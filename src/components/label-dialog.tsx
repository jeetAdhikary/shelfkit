import BarcodeLabel from "./label";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

import { usePDF, Resolution, Margin, Options } from "react-to-pdf";

export interface LabelData {
  barcode: string;
  sku: string;
  price: string;
}

interface LabelDialogProps {
  labels: LabelData[];
  isOpen: boolean;
  onOpenChange: (value: false) => void;
}

const options: Options = {
  filename: "advanced-example.pdf",
  method: "open",
  // default is Resolution.MEDIUM = 3, which should be enough, higher values
  // increases the image quality but also the size of the PDF, so be careful
  // using values higher than 10 when having multiple pages generated, it
  // might cause the page to crash or hang.
  resolution: Resolution.EXTREME,
  page: {
    // margin is in MM, default is Margin.NONE = 0
    margin: Margin.NONE,
    // default is 'A4'
    format: [60, 40],
    // default is 'portrait'
    orientation: "landscape",
  },
  canvas: {
    // default is 'image/jpeg' for better size performance
    mimeType: "image/jpeg",
    qualityRatio: 1,
  },
  // Customize any value passed to the jsPDF instance and html2canvas
  // function. You probably will not need this and things can break,
  // so use with caution.
  overrides: {
    // see https://artskydj.github.io/jsPDF/docs/jsPDF.html for more options
    pdf: {
      compress: true,
    },
    // see https://html2canvas.hertzen.com/configuration for more options
    canvas: {
      useCORS: true,
    },
  },
};

export function LabelDialog(props: LabelDialogProps) {
  const { isOpen, onOpenChange, labels = [] } = props;
  const { toPDF, targetRef } = usePDF(options);

  const onGeneratePdf = () => {
    let filename = "";
    if (labels.length === 1) {
      filename = `label-${labels[0].barcode}.pdf`;
    } else {
      filename = `labels-${Date.now()}.pdf`;
    }
    toPDF({ filename });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Barcode Label</DialogTitle>
        </DialogHeader>
        <div className="flex justify-center max-h-[calc(100vh/2)] overflow-y-scroll">
          <div ref={targetRef} className="w-min h-min flex flex-col">
            {labels.map((item) => (
              <div
                key={item.barcode}
                style={{ width: "60mm", height: "40mm" }}
              >
                <BarcodeLabel
                  barcode={item.barcode}
                  sku={item.sku}
                  price={item.price}
                />
              </div>
            ))}
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => onGeneratePdf()}>Print</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
