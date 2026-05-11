Feature: User Registration

  Scenario: Successful user registration

    Given the user navigates to sign up page
    When the user registers a new account
    Then the account should be created successfully