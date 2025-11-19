import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload as UploadIcon, FileText, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const Upload = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    labeled: null,
    unlabeled: null,
    complete: null,
  });

  const handleFileUpload = (type: string, file: File) => {
    setFiles((prev) => ({ ...prev, [type]: file }));
    toast.success(`${type} dataset uploaded successfully`);
  };

  const handleProceed = () => {
    if (!files.labeled || !files.unlabeled) {
      toast.error("Please upload at least labeled and unlabeled datasets");
      return;
    }
    
    // Store files in sessionStorage for other pages to access
    const fileData = {
      labeled: files.labeled.name,
      unlabeled: files.unlabeled.name,
      complete: files.complete?.name,
    };
    sessionStorage.setItem("uploadedFiles", JSON.stringify(fileData));
    
    toast.success("Processing datasets...");
    navigate("/cleaning");
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">SMS Spending Analyzer</h1>
          <p className="text-muted-foreground text-lg">
            Upload your SMS datasets to extract financial insights
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <FileUploadCard
            title="Labeled Dataset"
            description="SMS messages labeled as financial/non-financial"
            type="labeled"
            file={files.labeled}
            onUpload={handleFileUpload}
            required
          />
          <FileUploadCard
            title="Unlabeled Dataset"
            description="SMS messages to be classified"
            type="unlabeled"
            file={files.unlabeled}
            onUpload={handleFileUpload}
            required
          />
          <FileUploadCard
            title="Complete Dataset"
            description="Full synthetic + real SMS data (optional)"
            type="complete"
            file={files.complete}
            onUpload={handleFileUpload}
          />
        </div>

        <div className="flex justify-center pt-6">
          <Button
            size="lg"
            onClick={handleProceed}
            disabled={!files.labeled || !files.unlabeled}
            className="min-w-[200px]"
          >
            Proceed to Analysis
          </Button>
        </div>
      </div>
    </div>
  );
};

interface FileUploadCardProps {
  title: string;
  description: string;
  type: string;
  file: File | null;
  onUpload: (type: string, file: File) => void;
  required?: boolean;
}

const FileUploadCard = ({
  title,
  description,
  type,
  file,
  onUpload,
  required = false,
}: FileUploadCardProps) => {
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.endsWith(".csv")) {
      onUpload(type, droppedFile);
    } else {
      toast.error("Please upload a CSV file");
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      onUpload(type, selectedFile);
    }
  };

  return (
    <Card className="p-6 border-2 border-dashed hover:border-primary transition-colors">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground">
              {title}
              {required && <span className="text-destructive ml-1">*</span>}
            </h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>

        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
          onClick={() => document.getElementById(`file-${type}`)?.click()}
        >
          {file ? (
            <div className="flex flex-col items-center gap-2">
              <CheckCircle className="w-12 h-12 text-success" />
              <p className="text-sm font-medium text-foreground">{file.name}</p>
              <p className="text-xs text-muted-foreground">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <UploadIcon className="w-12 h-12 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Drop CSV file here or click to browse
              </p>
            </div>
          )}
          <input
            id={`file-${type}`}
            type="file"
            accept=".csv"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      </div>
    </Card>
  );
};

export default Upload;
