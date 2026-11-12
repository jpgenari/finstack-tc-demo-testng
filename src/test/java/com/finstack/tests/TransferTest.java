package com.finstack.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertTrue;

import com.finstack.base.BaseTest;
import com.finstack.pages.Toast;
import com.finstack.pages.TransferDialog;
import org.testng.annotations.Test;

public class TransferTest extends BaseTest {

  private TransferDialog openTransfer() {
    return openLogin().signInWithEmail(DEMO_EMAIL, DEMO_PASSWORD).sidebar().goToAccounts().openTransfer();
  }

  @Test(description = "TC-09 Customer moves money from checking to savings")
  public void transferCheckingToSavings() {
    TransferDialog transfer = openTransfer()
        .enterAmount("500")
        .from("Main Checking")
        .to("High-Yield Savings");
    assertEquals(transfer.summary(), "Main Checking High-Yield Savings $500");
    transfer.transferNow();

    Toast toast = new Toast(driver());
    assertTrue(toast.isShown("Transfer Complete"), "Success toast should appear");
    assertEquals(toast.message("Transfer Complete"), "$500 transferred successfully!");
  }

  @Test(description = "TC-10 A transfer larger than the account balance is rejected")
  public void transferAboveBalanceIsRejected() {
    TransferDialog transfer = openTransfer()
        .enterAmount("20000")
        .from("Main Checking")
        .to("Emergency Fund");
    transfer.transferNow();

    Toast toast = new Toast(driver());
    assertTrue(toast.isShown("Insufficient Funds"), "Error toast should appear");
    assertEquals(toast.message("Insufficient Funds"), "Insufficient funds in source account");
    assertTrue(transfer.isOpen(), "Dialog should stay open");
  }
}
