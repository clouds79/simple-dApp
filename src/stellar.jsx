import freighterApi from "@stellar/freighter-api";
import {
  Horizon,
  TransactionBuilder,
  Networks,
  BASE_FEE,
  Operation,
  Asset,
  StrKey,
} from "@stellar/stellar-sdk";

export const server = new Horizon.Server("https://horizon-testnet.stellar.org");
export const NETWORK = Networks.TESTNET;

export async function connectWallet() {
  var connected = await freighterApi.isConnected();
  if (!connected) {
    throw new Error(
      "Freighter not found. Make sure the extension is installed and refresh the page.",
    );
  }

  await freighterApi.requestAccess();

  var publicKey = await freighterApi.getPublicKey();
  return publicKey;
}

export async function getBalance(publicKey) {
  var account = await server.loadAccount(publicKey);
  var xlm = account.balances.find(function (b) {
    return b.asset_type === "native";
  });
  return xlm ? parseFloat(xlm.balance).toFixed(4) : "0.0000";
}

export async function sendPayment(fromKey, toAddress, amount) {
  if (!StrKey.isValidEd25519PublicKey(toAddress)) {
    throw new Error("Invalid destination address");
  }

  if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
    throw new Error("Invalid amount");
  }

  var account = await server.loadAccount(fromKey);

  var tx = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: NETWORK,
  })
    .addOperation(
      Operation.payment({
        destination: toAddress,
        asset: Asset.native(),
        amount: String(amount),
      }),
    )
    .setTimeout(30)
    .build();

  var signedXdr = await freighterApi.signTransaction(tx.toXDR(), {
    networkPassphrase: NETWORK,
  });

  var xdr = typeof signedXdr === "string" ? signedXdr : signedXdr.signedTxXdr;

  var signedTx = TransactionBuilder.fromXDR(xdr, NETWORK);
  var response = await server.submitTransaction(signedTx);
  return response.hash;
}

export async function getTransactions(publicKey) {
  var page = await server
    .transactions()
    .forAccount(publicKey)
    .order("desc")
    .limit(10)
    .call();

  return page.records;
}
