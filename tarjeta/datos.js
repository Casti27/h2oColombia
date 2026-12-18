// IDs de tarjeta NFC.
// "gabriel" y "maria" ya están bloqueados en sus tarjetas: NO cambiar esos ids.
// Las demás usan ids genéricos por número de tarjeta física (t03, t04, ...).
// Si una persona sale, se reemplazan sus datos dentro del mismo id y la tarjeta se reutiliza.
const colaboradores = {
  gabriel: {
    firstName: "Gabriel",
    lastName: "Ospina Mosquera",
    title: "Gerencia",
    intro: "H2O Colombia\nSoluciones y acompañamiento para hacer realidad tu proyecto.",
    phone: "+573102480727",
    email: "gerencia@h2ocolombia.com",
    avatar: "https://res.cloudinary.com/daib0eknj/image/upload/v1790781393/WhatsApp_Image_2026-09-30_at_10.14.32_AM_nkvnz2.jpg",
    vcfFile: "gabriel-ospina-mosquera-h2o.vcf",
    organization: "H2O Colombia SAS",
    website: "https://h2ocolombia.com"
  },
  maria: {
    firstName: "Maria Alejandra",
    lastName: "Martinez",
    title: "Directora de compras",
    intro: "H2O Colombia\nSoluciones y acompañamiento para hacer realidad tu proyecto.",
    phone: "+573197074145",
    email: "dir.compras@h2ocolombia.com",
    avatar: "https://res.cloudinary.com/daib0eknj/image/upload/v1790827319/aleja_tvc45r.jpg",
    vcfFile: "maria-alejandra-martinez-h2o.vcf",
    organization: "H2O Colombia SAS",
    website: "https://h2ocolombia.com"
  },
  t03: {
    firstName: "Juan Carlos",
    lastName: "Bravo",
    title: "Director de calidad",
    intro: "H2O Colombia\nSoluciones y acompañamiento para hacer realidad tu proyecto.",
    phone: "+573154645085",
    email: "gerencia_calidad@h2ocolombia.com",
    avatar: "https://res.cloudinary.com/daib0eknj/image/upload/v1790831130/copy_of_juancarlos_ngaoi7.jpg",
    vcfFile: "juan-carlos-bravo-h2o.vcf",
    organization: "H2O Colombia SAS",
    website: "https://h2ocolombia.com"
  },
  t04: {
    firstName: "Luis Hernando",
    lastName: "Ortiz Quin",
    title: "Gerencia de operación",
    intro: "H2O Colombia\nSoluciones y acompañamiento para hacer realidad tu proyecto.",
    phone: "+573108855058",
    email: "geroperaciones@h2ocolombia.com",
    avatar: "https://res.cloudinary.com/daib0eknj/image/upload/v1795716700/WhatsApp_Image_2026-09-30_at_6.08.43_PM_caeqqo.jpg",
    vcfFile: "luis-hernando-ortiz-quin-h2o.vcf",
    organization: "H2O Colombia SAS",
    website: "https://h2ocolombia.com"
  },
  t05: {
    firstName: "Ricardo",
    lastName: "Aragon Rodriguez",
    title: "Controller",
    intro: "H2O Colombia\nSoluciones y acompañamiento para hacer realidad tu proyecto.",
    phone: "+573233268356",
    email: "controller@h2ocolombia.com",
    avatar: "",
    vcfFile: "ricardo-aragon-rodriguez-h2o.vcf",
    organization: "H2O Colombia SAS",
    website: "https://h2ocolombia.com"
  },
  t06: {
    firstName: "Paola Andrea",
    lastName: "James Guerrero",
    title: "Directora de recursos humanos",
    intro: "H2O Colombia\nSoluciones y acompañamiento para hacer realidad tu proyecto.",
    phone: "+573103894677",
    email: "dir.rrhh@h2ocolombia.com",
    avatar: "",
    vcfFile: "paola-andrea-james-guerrero-h2o.vcf",
    organization: "H2O Colombia SAS",
    website: "https://h2ocolombia.com"
  },
  t07: {
    firstName: "Juanita",
    lastName: "del Pilar",
    title: "Directora de Tesorería",
    intro: "H2O Colombia\nSoluciones y acompañamiento para hacer realidad tu proyecto.",
    phone: "+573134639703",
    email: "tesoreria@h2ocolombia.com",
    avatar: "",
    vcfFile: "juanita-del-pilar-h2o.vcf",
    organization: "H2O Colombia SAS",
    website: "https://h2ocolombia.com"
  }
};
