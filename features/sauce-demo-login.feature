Feature: SauceDemo login

  Scenario: Log in with valid credentials
    Given I open the SauceDemo login page
    When I log in with username "standard_user" and password "secret_sauce"
    Then I should reach the inventory page and see "Products"

  Scenario: Reject invalid credentials
    Given I open the SauceDemo login page
    When I log in with username "invalid_user" and password "wrong_password"
    Then I should see the login error "Epic sadface: Username and password do not match any user in this service"

  Scenario: Reject a locked-out user
    Given I open the SauceDemo login page
    When I log in with username "locked_out_user" and password "secret_sauce"
    Then I should see the login error "Epic sadface: Sorry, this user has been locked out."

  Scenario: Require a username
    Given I open the SauceDemo login page
    When I log in with username "" and password "secret_sauce"
    Then I should see the login error "Epic sadface: Username is required"

  Scenario: Require a password
    Given I open the SauceDemo login page
    When I log in with username "standard_user" and password ""
    Then I should see the login error "Epic sadface: Password is required"
