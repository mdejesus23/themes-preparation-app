import qrcode from '../../public/melqr.jpg';

function BuyMeACoffee() {
  return (
    <div className="mx-auto mt-10 flex max-w-md flex-col items-center justify-center rounded-lg border border-borderColor bg-bgPrimary p-6 shadow-lg">
      <h1 className="text-2xl text-textPrimary font-bold">Buy Me a Coffee</h1>
      <p className="mt-2 text-textSecondary text-center">
        Support my work by buying me a coffee! Scan the QR code below.
      </p>
      <img
        src={qrcode}
        alt="Buy Me a Coffee QR Code"
        className="mt-6 border-borderColor w-full rounded-md border"
      />
    </div>
  );
}
export default BuyMeACoffee;
