package com.finstack.pages;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

/** Shared waits and actions. Page objects expose intent; locators stay private to each page. */
public abstract class BasePage {

  protected final WebDriver driver;
  protected final WebDriverWait wait;

  protected BasePage(WebDriver driver) {
    this.driver = driver;
    this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
  }

  /** Any element whose trimmed text is exactly {@code text}. */
  protected static By text(String text) {
    return By.xpath("//*[normalize-space()=" + literal(text) + "]");
  }

  /** A button whose trimmed label is exactly {@code label}. */
  protected static By button(String label) {
    return By.xpath("//button[normalize-space()=" + literal(label) + "]");
  }

  protected WebElement visible(By locator) {
    return wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
  }

  protected void click(By locator) {
    wait.until(ExpectedConditions.elementToBeClickable(locator)).click();
  }

  protected void type(By locator, String value) {
    WebElement field = visible(locator);
    field.clear();
    field.sendKeys(value);
  }

  protected String textOf(By locator) {
    return visible(locator).getText().trim();
  }

  protected boolean isVisible(By locator) {
    try {
      return visible(locator).isDisplayed();
    } catch (org.openqa.selenium.TimeoutException e) {
      return false;
    }
  }

  protected boolean isGone(By locator) {
    try {
      return wait.until(ExpectedConditions.invisibilityOfElementLocated(locator));
    } catch (org.openqa.selenium.TimeoutException e) {
      return false;
    }
  }

  /** Open a dropdown (button[role=combobox]) and pick the option containing {@code option}. */
  protected void choose(By trigger, String option) {
    click(trigger);
    click(By.xpath("//*[@role='option' and contains(normalize-space(), " + literal(option) + ")]"));
    wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector("[role='listbox']")));
  }

  /** XPath string literal that survives apostrophes (e.g. "Let's"). */
  protected static String literal(String value) {
    if (!value.contains("'")) {
      return "'" + value + "'";
    }
    return "concat('" + value.replace("'", "', \"'\", '") + "')";
  }
}
