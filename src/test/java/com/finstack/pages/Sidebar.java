package com.finstack.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class Sidebar extends BasePage {

  public Sidebar(WebDriver driver) {
    super(driver);
  }

  private static By link(String name) {
    return By.xpath("//nav//a[normalize-space()=" + literal(name) + "]");
  }

  public AccountsPage goToAccounts() {
    click(link("Accounts"));
    return new AccountsPage(driver).waitUntilLoaded();
  }
}
