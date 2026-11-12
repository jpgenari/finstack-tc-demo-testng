package com.finstack.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertTrue;

import com.finstack.base.BaseTest;
import com.finstack.pages.SendMoneyDialog;
import com.finstack.pages.Toast;
import org.testng.annotations.Test;

public class SendMoneyTest extends BaseTest {

  private SendMoneyDialog openSendMoney() {
    return openLogin().signInWithEmail(DEMO_EMAIL, DEMO_PASSWORD).openSendMoney();
  }

  @Test(description = "TC-05 Customer sends money to an email recipient")
  public void sendMoneyToEmailRecipient() {
    SendMoneyDialog sendMoney = openSendMoney()
        .enterAmount("250")
        .fromAccount("Main Checking")
        .toRecipient("jane.doe@example.com")
        .withMemo("Dinner split");
    sendMoney.send();

    Toast toast = new Toast(driver());
    assertTrue(toast.isShown("Transfer Complete"), "Success toast should appear");
    assertEquals(toast.message("Transfer Complete"), "250 sent successfully to jane.doe@example.com!");
    assertTrue(sendMoney.isClosed(), "Send Money dialog should close after sending");
  }

  @Test(description = "TC-06 Sending without a source account shows a missing-information error")
  public void sendMoneyRequiresSourceAccount() {
    SendMoneyDialog sendMoney = openSendMoney()
        .enterAmount("75")
        .toRecipient("jane.doe@example.com");
    sendMoney.submitWithEnter();

    Toast toast = new Toast(driver());
    assertTrue(toast.isShown("Missing Information"), "Validation toast should appear");
    assertEquals(toast.message("Missing Information"), "Please fill in all required fields");
    assertTrue(sendMoney.isOpen(), "Dialog should stay open so the customer can fix the form");
  }
}
