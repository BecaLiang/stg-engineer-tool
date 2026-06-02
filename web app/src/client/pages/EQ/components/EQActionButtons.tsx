import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../../ui/button";
import { Checkbox } from "../../../ui/checkbox";
import { Label } from "../../../ui/label";
import { Plus, Edit, Download } from "lucide-react";
import { Link } from "wasp/client/router";
import { routes } from "wasp/client/router";
import { toast } from "sonner";
import FileUploadButton from "./FileUploadButton";

interface EQActionButtonsProps {
  selectedItems: string[];
  selectAll: boolean;
  onSelectAllChange: (checked: boolean) => void;
  onExportEQ: () => void;
  onDeleteSelected: () => void;
  isLoading?: boolean;
}

const EQActionButtons: React.FC<EQActionButtonsProps> = ({
  selectedItems,
  selectAll,
  onSelectAllChange,
  onExportEQ,
  onDeleteSelected,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  
  const handleEditClick = () => {
    if (selectedItems.length === 0) {
      toast.error(t('EQ.actions.selectToEdit'));
      return;
    }
    if (selectedItems.length > 1) {
      toast.error(t('EQ.actions.selectOnlyOne'));
      return;
    }
    // Navigate to edit page with the selected ID
    const editUrl = routes.EditEQRoute.build({ params: { eqId: selectedItems[0] } });
    window.location.href = editUrl;
  };

  const handleDeleteClick = () => {
    if (selectedItems.length === 0) {
      toast.error(t('EQ.actions.selectToDelete'));
      return;
    }
    onDeleteSelected();
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center space-x-2">
        <Checkbox
          id="select-all"
          checked={selectAll}
          onCheckedChange={(checked) => onSelectAllChange(checked === true)}
          disabled={isLoading}
        />
        <Label htmlFor="select-all">{t('EQ.actions.selectAll')}</Label>
      </div>
      
      <Link to={routes.CreateEQRoute.to}>
        <Button className="bg-green-600 hover:bg-green-700 text-white" disabled={isLoading}>
          <Plus className="mr-2 h-4 w-4" />
          {t('EQ.actions.createNewCase')}
        </Button>
      </Link>
      
      <FileUploadButton disabled={isLoading} selectedItems={selectedItems} />
      
      {selectedItems.length === 1 && (
        <Button 
          variant="outline" 
          className="border-blue-600 text-blue-600 hover:bg-blue-50"
          onClick={handleEditClick}
          disabled={isLoading}
        >
          <Edit className="mr-2 h-4 w-4" />
          {t('EQ.actions.editEQ')}
        </Button>
      )}
      
      {selectedItems.length > 0 && (
        <Button 
          variant="secondary"
          className="bg-gray-600 hover:bg-gray-700 text-white"
          onClick={onExportEQ}
          disabled={isLoading}
        >
          <Download className="mr-2 h-4 w-4" />
          {t('EQ.actions.exportEQ')}
        </Button>
      )}

      {selectedItems.length > 0 && (
        <Button 
          variant="destructive"
          onClick={handleDeleteClick}
          disabled={isLoading}
        >
          {t('EQ.actions.deleteSelected', { count: selectedItems.length })}
        </Button>
      )}
    </div>
  );
};

export default EQActionButtons; 