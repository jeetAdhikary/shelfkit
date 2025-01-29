"use client";
import JsBarcode from "jsbarcode";
import { useEffect, useRef } from "react";

const INR = Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

interface BarcodeLabelProps {
  barcode: string;
  sku: string;
  price: string;
  bottomMessage?: string;
}

const BarcodeLabel = (props: BarcodeLabelProps) => {
  const {
    barcode,
    sku,
    price,
    bottomMessage = "visit www.thelilacsky.in",
  } = props;
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      JsBarcode(canvasRef.current, barcode, {
        format: "CODE128",
        width: 2,
        height: 25,
        displayValue: true,
        fontSize: 8,
        margin: 0,
        // textPosition:'top',
      });
    }
  }, [barcode]);

  return (
    <div
      className="px-3 py-4 bg-white h-full w-full"
      // style={{ width: "267px", height: "151px" }}
    >
      <div className="text-center text-xs font-bold mb-2">{sku}</div>
      <svg ref={canvasRef} className="w-full h-[60px]"></svg>
      <div className="text-center text-base font-bold">
        MRP: {INR.format(Number(price))}
      </div>
      <div className="text-center text-xs">{bottomMessage}</div>
    </div>
  );
};

export default BarcodeLabel;
