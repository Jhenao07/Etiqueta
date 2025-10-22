


export interface labelProduct {
  codeProduct: string;
  nameProduct: string;
  stateMatter: string;
  manufacturer: string;
  warningPhrase: string;
  hazards: hazards[];
  stickers: stickers[];
  hazardPhrase: string;
  representativePhrase: hazards;
  storageColor: storageColor;
}


export interface hazards {
  hazardCode: string;
  hazardPhrase: string;
  representativePhrase: string;
}

export interface stickers {
  typeSticker: string;
  codeSticker: string;
  descriptionSticker: string;
  imageSticker: string;
}

export interface storageColor {
  hazardCode: string;
  categories: string;
  color: string;
}
