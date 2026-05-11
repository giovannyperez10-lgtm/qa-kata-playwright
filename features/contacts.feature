Feature: Contact Management

  Scenario: Create a new contact

    Given the user creates a new account
    When the user creates a new contact
    Then the contact should be displayed in the contact list


  Scenario: Edit a contact

    Given the user creates a new account
    And the user creates a new contact
    When the user edits the contact
    Then the edited contact should be displayed
    

  Scenario: Delete a contact

    Given the user creates a new account
    And the user creates a new contact
    When the user deletes the contact
    Then the contact should no longer exist