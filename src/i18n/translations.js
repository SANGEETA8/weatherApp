import { I18n } from "i18n-js";

const i18n = new I18n({
  en: {
    humidity: "Humidity",
    wind: "Wind",
    refresh: "Refresh Weather",
    search: "Search city",
  },
  hi: {
    humidity: "नमी",
    wind: "हवा",
    refresh: "मौसम रिफ्रेश करें",
    search: "शहर खोजें",
  },
});

i18n.locale = "en";
i18n.enableFallback = true;

export default i18n;
