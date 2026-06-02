import { useTranslation } from "react-i18next";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Globe } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../ui/tooltip";

const languages = [
  { code: "en", name: "English" },
  { code: "zh", name: "中文" },
  { code: "th", name: "ไทย" },
  { code: "de", name: "Deutsch" },
] as const;

type LanguageCode = (typeof languages)[number]["code"];

interface LanguageSwitcherProps {
  collapsed?: boolean;
}

const LanguageSwitcher = ({ collapsed = false }: LanguageSwitcherProps) => {
  const { i18n, t } = useTranslation();

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center justify-center p-2 rounded-md hover:bg-sidebar-accent cursor-pointer">
            <Globe className="h-4 w-4 text-muted-foreground" />
          </div>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>{t('SideBar.Language')}: {currentLanguage.name}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Select
      value={currentLanguage.code}
      onValueChange={(value: LanguageCode) => {
        i18n.changeLanguage(value);
      }}
    >
      <SelectTrigger className="w-full">
        <SelectValue>
          {languages.find((lang) => lang.code === i18n.language)?.name ||
            "English"}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {languages.map((language) => (
          <SelectItem key={language.code} value={language.code}>
            {language.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default LanguageSwitcher;
