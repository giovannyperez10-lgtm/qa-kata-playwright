Feature: API Contact Management

  Scenario: Create contact using API

    Given the user creates an account through API
    When the user creates a contact through API
    Then the API should return the created contact