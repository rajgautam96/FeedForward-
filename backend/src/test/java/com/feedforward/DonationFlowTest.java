package com.feedforward;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.Instant;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class DonationFlowTest {
  @Autowired MockMvc mvc;
  @Autowired ObjectMapper mapper;

  private String register(String email, String role) throws Exception {
    var response =
        mvc.perform(
                post("/api/auth/register")
                    .contentType("application/json")
                    .content(
                        mapper.writeValueAsString(
                            Map.of(
                                "email",
                                email,
                                "name",
                                role,
                                "password",
                                "example-password",
                                "role",
                                role))))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse();
    return "Bearer " + mapper.readTree(response.getContentAsString()).get("token").asText();
  }

  @Test
  void enforcesRolesAndPickupTransitions() throws Exception {
    var donor = register("donor@example.org", "DONOR");
    var ngo = register("ngo@example.org", "NGO");
    var other = register("other@example.org", "NGO");
    String body =
        mapper.writeValueAsString(
            Map.of(
                "name",
                "Rice",
                "organization",
                "Kitchen",
                "city",
                "Bengaluru",
                "category",
                "Cooked meals",
                "servings",
                20,
                "notes",
                "Packed",
                "expiresAt",
                Instant.now().plusSeconds(3600).toString()));
    mvc.perform(
            post("/api/donations")
                .header("Authorization", ngo)
                .contentType("application/json")
                .content(body))
        .andExpect(status().isForbidden());
    var response =
        mvc.perform(
                post("/api/donations")
                    .header("Authorization", donor)
                    .contentType("application/json")
                    .content(body))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse();
    String id = mapper.readTree(response.getContentAsString()).get("id").asText();
    mvc.perform(
            patch("/api/donations/" + id + "/status")
                .header("Authorization", ngo)
                .contentType("application/json")
                .content("{\"status\":\"CLAIMED\"}"))
        .andExpect(status().isOk());
    mvc.perform(
            patch("/api/donations/" + id + "/status")
                .header("Authorization", other)
                .contentType("application/json")
                .content("{\"status\":\"COLLECTED\"}"))
        .andExpect(status().isForbidden());
    mvc.perform(
            patch("/api/donations/" + id + "/status")
                .header("Authorization", ngo)
                .contentType("application/json")
                .content("{\"status\":\"DELIVERED\"}"))
        .andExpect(status().isConflict());
    mvc.perform(
            patch("/api/donations/" + id + "/status")
                .header("Authorization", ngo)
                .contentType("application/json")
                .content("{\"status\":\"COLLECTED\"}"))
        .andExpect(status().isOk());
    mvc.perform(
            patch("/api/donations/" + id + "/status")
                .header("Authorization", ngo)
                .contentType("application/json")
                .content("{\"status\":\"DELIVERED\"}"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("DELIVERED"));
  }
}
