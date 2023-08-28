import "@emotion/react";
declare module "@emotion/react" {
  export interface Theme {
    Base: Base;
    Gray: Gray;
    Primary: Gray;
    Error: Gray;
    Warning: Gray;
    Success: Gray;
    Cyan: Gray;
    "Blue light": Gray;
    Blue: Gray;
    "Blue dark": Gray;
    Indigo: Gray;
    Violet: Gray;
    Purple: Gray;
    Fuchsia: Gray;
    Pink: Gray;
    Rosé: Gray;
    Orange: Gray;
    Shadows: Shadows;
    fontFamilies: FontFamilies;
    lineHeights: LineHeights;
    fontWeights: FontWeights;
    fontSize: LineHeights;
    letterSpacing: LetterSpacing;
    paragraphSpacing: LetterSpacing;
    H1: H1;
    H2: H2;
    H3: H3;
    H4: H4;
    Body: Body;
    Footnote: Footnote;
    textCase: TextCase;
    textDecoration: TextCase;
    paragraphIndent: LetterSpacing;
  }

  interface TextCase {
    none: Blank;
  }

  interface Footnote {
    "Regular - 12": Regular30;
    "Medium - 12": Regular30;
    "SemiBold - 12": Regular30;
    "Bold - 12": Regular30;
  }

  interface Body {
    "Regular - 14": Regular30;
    "Medium - 14": Regular30;
    "SemiBold - 14": Regular30;
    "Bold - 14": Regular30;
    "Mono - 14": Regular30;
  }

  interface H4 {
    "Regular - 16": Regular30;
    "Medium - 16": Regular30;
    "SemiBold - 16": Regular30;
    "Bold - 16": Regular30;
  }

  interface H3 {
    "Regular - 20": Regular30;
    "Medium - 20": Regular30;
    "SemiBold - 20": Regular30;
    "Bold - 20": Regular30;
  }

  interface H2 {
    "Regular - 24": Regular30;
    "Medium - 24": Regular30;
    "SemiBold - 24": Regular30;
    "Bold - 24": Regular30;
  }

  interface H1 {
    "Regular - 30": Regular30;
    "Medium - 30": Regular30;
    "SemiBold - 30": Regular30;
    "Bold - 30": Regular30;
  }

  interface Regular30 {
    value: Value2;
    type: string;
  }

  interface Value2 {
    fontFamily: string;
    fontWeight: string;
    lineHeight: string;
    fontSize: string;
    letterSpacing: string;
    paragraphSpacing: string;
    paragraphIndent: string;
    textCase: string;
    textDecoration: string;
  }

  interface LetterSpacing {
    "0": Blank;
  }

  interface FontWeights {
    "inter-0": Blank;
    "inter-1": Blank;
    "inter-2": Blank;
    "inter-3": Blank;
    "ibm-plex-mono-4": Blank;
  }

  interface LineHeights {
    "0": Blank;
    "1": Blank;
    "2": Blank;
    "3": Blank;
    "4": Blank;
    "5": Blank;
  }

  interface FontFamilies {
    inter: Blank;
    "ibm-plex-mono": Blank;
  }

  interface Shadows {
    "Level 1": Level1;
    "Level 2": Level1;
    "Level 3": Level1;
    "Level 4": Level4;
    "Level 5": Level4;
  }

  interface Level4 {
    value: Value;
    type: string;
  }

  interface Level1 {
    value: Value[];
    type: string;
  }

  interface Value {
    color: string;
    type: string;
    x: number;
    y: number;
    blur: number;
    spread: number;
  }

  interface Gray {
    "25": Blank;
    "50": Blank;
    "100": Blank;
    "200": Blank;
    "300": Blank;
    "400": Blank;
    "500": Blank;
    "600": Blank;
    "700": Blank;
    "800": Blank;
    "900": Blank;
  }

  interface Base {
    Blank: Blank;
    White: Blank;
    Black: Blank;
  }

  interface Blank {
    value: string;
    type: string;
  }
}
