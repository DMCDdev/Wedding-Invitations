// Wedding content. Edit names and details here; the page reads everything from this file.

export const DRESS_CODE = {
  text: "WE KINDLY ENCOURAGE OUR GUESTS TO WEAR THESE NEUTRAL COLORS TO COMPLIMENT OUR BEIGE-THEMED WEDDING",
  colors: ["#d6bd9f", "#d7a687", "#f1ddcd", "#9f5830", "#86462a"],
};

export const CEREMONY = {
  name: "Our Lady of Fatima Parish",
  place: "Tugas, Balangasan, Pagadian City",
  mapUrl:
    "https://www.google.com/maps/place/Our+Lady+of+Fatima+Parish/@7.8220635,123.4238278,326m/data=!3m1!1e3!4m6!3m5!1s0x32541813142ef52d:0xf7feb9c441d4ca08!8m2!3d7.8219621!4d123.4232104!16s%2Fg%2F1hf42t831?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
};
export const RECEPTION = {
  name: "Diocesan Pastoral Center",
  place: "Ballesteros, Balangasan, Pagadian City",
  mapUrl:
    "https://www.google.com/maps/place/Diocesan+Pastoral+Center/@7.8238439,123.427614,195m/data=!3m1!1e3!4m6!3m5!1s0x325419003613cf23:0x181d141cbc7646c3!8m2!3d7.8241966!4d123.4280907!16s%2Fg%2F11yq_vq07x?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
};

export type Role = { label: string; names: string[] };

export const PARENTS: Role[] = [
  { label: "Bride's Parents", names: ["GINA O. PADILLA AND ANGELITO M. DABAL"] },
  { label: "Groom's Parents", names: ["ELENA R. CABEZAS AND RODRIGO S. LEYSON"] },
];

export const BRIDE_SIDE: Role[] = [
  { label: "Maid of Honor", names: ["CYMBELINE GRACE P. DABAL"] },
  { label: "Bridesmaids", names: ["FE MACAPAS", "GEIANE KIRSTEN JUMAWID", "MARIA AMOR ANTINIERO"] },
  {
    label: "Flower Girls",
    names: ["RAIZA MONG", "RUHAINA JANE P. SUMAMBAN", "MARY CHRISHANE G. RUBIN", "JOLAICA S. BAROY"],
  },
];

export const GROOM_SIDE: Role[] = [
  { label: "Best Man", names: ["IVAN HARDRICK L. CORTES"] },
  { label: "Groomsmen", names: ["ELRYN JAN P. PARAN", "ENGR. DEXCELL RAVE C. BAYOBAY", "JOGENERINO TOLEDO"] },
  { label: "Ring Bearer", names: ["JOVANN LUKE L. BECONG"] },
  { label: "Bible Bearer", names: ["RHYKER PHOENIX D. DULATRE"] },
  { label: "Coin Bearer", names: ["JOVANN JOHN L. BECONG"] },
  { label: "Bride's Banner", names: ["JOVANNA MARYLYN L. BECONG & ZEV LEEVI C. LEYSON"] },
];

export const PRINCIPAL_SPONSORS = [
  "MR. & MRS. ALDEN ANTINIERO",
  "MR. & MRS. CATALINO FERNANDEZ II",
  "MR. & MRS. RICHARD CORTES",
  "MR. & MRS. MARCIAL LABRADOR",
  "MR. & MRS. GIOVANNI BODA",
  "MR. & MRS. MIENRAD NOEL GICOS",
  "MR. & MRS. HERRY SUGABO",
  "MR. & MRS. DEXTER PABINGWIT",
  "MR. & MRS. NORMAN CASINTO",
  "MR. & MRS. RAUL PUGATE",
  "MR. SALVADOR TINGA",
  "MS. NUMSY CADUNGOG",
  "MS. JENIFER JUMAWID",
  "MS. LIAME SISO",
];

export const SECONDARY_SPONSORS: Role[] = [
  { label: "Cord", names: ["MR & MRS RODEL AND LADY CHRISTIANNE LEYSON"] },
  { label: "Veil", names: ["MR & MRS. PHILIP JAMES AND ALMA CYNTHIA DULATRE"] },
  { label: "Candle", names: ["MR & MRS. JOVANNE AND LENDIE MAY BECONG"] },
];
