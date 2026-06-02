export function requireNodeEnvVar(name: string): string {
  const value = process.env[name];
  if (value === undefined) {
    throw new Error(`Env var ${name} is undefined`);
  } else {
    return value;
  }
}


const customerMapping = {
  // ifm electronics
  "ifm": "ifm electronics",
  "ifm, DE, Tettnang(ifm)": "ifm electronics",
  
  // Pilz GmbH & Co. KG
  "Pilz": "Pilz GmbH & Co. KG",
  
  // Sero GmbH
  "SERO": "Sero GmbH",
  "STG Info-Tek, CN, SUZHOU(ASK Industries S.p.A)": "Sero GmbH",
  
  // Viessmann Elektronik GmbH
  "Viessmann": "Viessmann Elektronik GmbH",
  "Viessmann, DE, Allendorf(Viessmann)": "Viessmann Elektronik GmbH",
  "Viessmann, DE, Allendorf(Viessmann Elektronik GmbH)": "Viessmann Elektronik GmbH",
  
  // Zollner Elektronik AG
  "Zollner": "Zollner Elektronik AG",
  
  // Deltec
  "Deltec": "Deltec",
  "Deltec, DE, Furth": "Deltec",
  "Deltec, DE, Furth(Hella）": "Deltec",
  
  // E.G.O. Produktion GmbH & Co. KG
  "EGO": "E.G.O. Produktion GmbH & Co. KG",
  "EGO, DE, Oberderdingen": "E.G.O. Produktion GmbH & Co. KG",
  "EGO, MX, Queretaro": "E.G.O. Produktion GmbH & Co. KG",
  "EGO, PL, Lodz": "E.G.O. Produktion GmbH & Co. KG",
  "EGO, ES, Llica de Vall": "E.G.O. Produktion GmbH & Co. KG",
  "EGO, DE, Oberderdingen(E.G.O.)": "E.G.O. Produktion GmbH & Co. KG",
  "EGO,DE,Oberderdingen": "E.G.O. Produktion GmbH & Co. KG",
  "EGO, MX,Queretaro": "E.G.O. Produktion GmbH & Co. KG"
};

// Function to find specification customer for a given customer name
export function getSpecificationCustomer(customerName: string) {
  // Direct match
  if (customerName in customerMapping) {
    return customerMapping[customerName as keyof typeof customerMapping];
  }
  
  // Partial match for customers not in mapping
  const lowerCustomer = customerName.toLowerCase();
  
  if (lowerCustomer.includes('ifm')) return "ifm electronics";
  if (lowerCustomer.includes('pilz')) return "Pilz GmbH & Co. KG";
  if (lowerCustomer.includes('sero')) return "Sero GmbH";
  if (lowerCustomer.includes('viessmann')) return "Viessmann Elektronik GmbH";
  if (lowerCustomer.includes('zollner')) return "Zollner Elektronik AG";
  if (lowerCustomer.includes('deltec')) return "Deltec";
  if (lowerCustomer.includes('ego') || lowerCustomer.includes('e.g.o')) return "E.G.O. Produktion GmbH & Co. KG";
  
  return null;
}