import React from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { EQFormData } from "../types";

interface EQInformationFormProps {
  formData: EQFormData;
  onInputChange: (field: string, value: string | string[]) => void;
}

const EQInformationForm: React.FC<EQInformationFormProps> = ({
  formData,
  onInputChange,
}) => {
  const { t } = useTranslation();
  const handleArrayInputChange = (field: string, value: string) => {
    // Convert comma-separated string to array
    const arrayValue = value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item);
    onInputChange(field, arrayValue);
  };

  const getArrayInputValue = (field: string) => {
    const value = formData[field as keyof typeof formData];
    return Array.isArray(value) ? value.join(", ") : "";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("CreateEQ.eqInformation.title")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Customer Name */}
          <div className="space-y-2">
            <Label htmlFor="customerName">
              {t("CreateEQ.eqInformation.customerNameRequired")}
            </Label>
            <Input
              id="customerName"
              value={formData.customerName}
              onChange={(e) => onInputChange("customerName", e.target.value)}
              placeholder={t("CreateEQ.eqInformation.customerNamePlaceholder")}
            />
          </div>

          {/* Customer P/N */}
          <div className="space-y-2">
            <Label htmlFor="customerPn">
              {t("CreateEQ.eqInformation.customerPN")}
            </Label>
            <Input
              id="customerPn"
              value={getArrayInputValue("customerPN")}
              onChange={(e) =>
                handleArrayInputChange("customerPN", e.target.value)
              }
              placeholder={t("CreateEQ.eqInformation.customerPNPlaceholder")}
            />
          </div>

          {/* STG P/N */}
          <div className="space-y-2">
            <Label htmlFor="stgPn">{t("CreateEQ.eqInformation.stgPN")}</Label>
            <Input
              id="stgPn"
              value={getArrayInputValue("stgPN")}
              onChange={(e) => handleArrayInputChange("stgPN", e.target.value)}
              placeholder={t("CreateEQ.eqInformation.stgPNPlaceholder")}
            />
          </div>

          {/* Factory P/N */}
          <div className="space-y-2">
            <Label htmlFor="factoryPn">
              {t("CreateEQ.eqInformation.factoryPN")}
            </Label>
            <Input
              id="factoryPn"
              value={getArrayInputValue("factoryPN")}
              onChange={(e) =>
                handleArrayInputChange("factoryPN", e.target.value)
              }
              placeholder={t("CreateEQ.eqInformation.factoryPNPlaceholder")}
            />
          </div>

          {/* Factory Engineer */}
          <div className="space-y-2">
            <Label htmlFor="factoryEngineer">
              {t("CreateEQ.eqInformation.factoryEngineer")}
            </Label>
            <Input
              id="factoryEngineer"
              value={formData.engineerName}
              onChange={(e) => onInputChange("engineerName", e.target.value)}
              placeholder={t(
                "CreateEQ.eqInformation.factoryEngineerPlaceholder"
              )}
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">{t("CreateEQ.eqInformation.date")}</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => onInputChange("date", e.target.value)}
            />
          </div>

          {/* Via Plugging Type */}
          <div className="space-y-2">
            <Label htmlFor="viaPluggingType">
              {t("CreateEQ.eqInformation.viaPluggingType")}
            </Label>
            <Select
              value={formData.viaPluggingType}
              onValueChange={(value) => onInputChange("viaPluggingType", value)}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={t(
                    "CreateEQ.eqInformation.viaPluggingTypePlaceholder"
                  )}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="塞孔类型 (via plug type)">
                  塞孔类型 (via plug type)
                </SelectItem>
                <SelectItem value="绿油全塞：IPC 4761 Type VI-b,Plug with solder mask">
                  绿油全塞：IPC 4761 Type VI-b,Plug with solder mask
                </SelectItem>
                <SelectItem value="绿油半塞+全塞：IPC 4761 Type VI-a+b,Plug with solder mask">
                  绿油半塞+全塞：IPC 4761 Type VI-a+b,Plug with solder mask
                </SelectItem>
                <SelectItem value="树脂塞孔+电镀填平：IPC 4761 Type VII, Resin plugged and capped">
                  树脂塞孔+电镀填平：IPC 4761 Type VII, Resin plugged and capped
                </SelectItem>
                <SelectItem value="树脂塞孔+双面开窗：IPC 4761 Type V. Plug with resin">
                  树脂塞孔+双面开窗：IPC 4761 Type V. Plug with resin
                </SelectItem>
                <SelectItem value="树脂塞孔+单面/双面盖油：IPC 4761 Type VI-a/b,Plug with resin">
                  树脂塞孔+单面/双面盖油：IPC 4761 Type VI-a/b,Plug with resin
                </SelectItem>
                <SelectItem value="表面处理后塞孔：IPC 4761 Type III-a plug after surface">
                  表面处理后塞孔：IPC 4761 Type III-a plug after surface
                </SelectItem>
                <SelectItem value="没有塞孔：No via plugging needed">
                  没有塞孔：No via plugging needed
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Size */}
          <div className="space-y-2">
            <Label htmlFor="size">{t("CreateEQ.eqInformation.size")}</Label>
            <Input
              id="size"
              value={formData.panelSize}
              onChange={(e) => onInputChange("panelSize", e.target.value)}
              placeholder={t("CreateEQ.eqInformation.sizePlaceholder")}
            />
          </div>

          {/* Base Material */}
          <div className="space-y-2">
            <Label htmlFor="baseMaterial">
              {t("CreateEQ.eqInformation.baseMaterial")}
            </Label>
            <Input
              id="baseMaterial"
              value={formData.baseMaterial}
              onChange={(e) => onInputChange("baseMaterial", e.target.value)}
              placeholder={t("CreateEQ.eqInformation.baseMaterialPlaceholder")}
            />
          </div>

          {/* Solder Mask */}
          <div className="space-y-2">
            <Label htmlFor="solderMask">
              {t("CreateEQ.eqInformation.solderMask")}
            </Label>
            <Input
              id="solderMask"
              value={formData.solderMask}
              onChange={(e) => onInputChange("solderMask", e.target.value)}
              placeholder={t("CreateEQ.eqInformation.solderMaskPlaceholder")}
            />
          </div>
        </div>

        {/* All Status */}
        <div className="space-y-2">
          <Label htmlFor="allStatus">
            {t("CreateEQ.eqInformation.allStatus")}
          </Label>
          <Select
            value={formData.status}
            onValueChange={(value) => onInputChange("status", value)}
          >
            <SelectTrigger>
              <SelectValue
                placeholder={t("CreateEQ.eqInformation.selectStatus")}
              />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Reviewing">
                {t("CreateEQ.eqInformation.statusReviewing")}
              </SelectItem>
              <SelectItem value="Pending">
                {t("CreateEQ.eqInformation.statusPending")}
              </SelectItem>
              <SelectItem value="Closed">
                {t("CreateEQ.eqInformation.statusClosed")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};

export default EQInformationForm;
