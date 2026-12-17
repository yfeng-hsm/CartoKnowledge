window.ruleGraphData = {
  "sections": {
    "2.4": "Map projections",
    "2.10": "Colour",
    "2.11": "Typography",
    "2.13": "Layout & hierarchy",
    "2.15": "Missing data & uncertainty",
    "3.3": "Choropleth maps",
    "3.4": "Proportional symbols",
    "3.6": "Map legends",
    "3.7": "Bivariate maps",
    "3.8": "Cartograms",
    "3.9": "Maps & time",
    "3.11": "Univariate diagrams",
    "3.12": "Comparative diagrams",
    "4.2": "Accessibility",
    "4.6": "Mobile maps",
    "4.8": "Animation",
    "4.11": "Atlases"
  },
  "rules": [
    {
      "id": "MSW-2.4-01",
      "name": "Equal-area shading",
      "section": "2.4",
      "statement": "Use an equal-area projection for thematic area shading or area-normalized density as specified in the text.",
      "original": "Thematic maps 2.4 Map Projections that rely on colour shading of areas (e.g., choropleth maps, shaded isoline maps) or density normalization by area (e.g., dot density maps) must use an equivalent projection to avoid area distortion and thus allow for comparisons across the map (see Section 3.1).",
      "source": "§2.4 Map Projections · pp. 30–31 · PDF 22",
      "status": "current"
    },
    {
      "id": "MSW-2.4-02",
      "name": "World projection choice",
      "section": "2.4",
      "statement": "Consider a compromise or equal-area projection for world SDG maps.",
      "original": "Therefore, compromise or equivalent projections are recommended for world SDG maps (Figure 2.4-2).",
      "source": "§2.4 Map Projections · pp. 30–31 · PDF 22",
      "status": "current"
    },
    {
      "id": "MSW-2.10-02",
      "name": "Sequential colours",
      "section": "2.10",
      "statement": "For ordinal or classed numerical data increasing in one direction, use a sequential scheme.",
      "original": "Use a sequential colour scheme for ordinal data or classed numerical data with an apparent increase from low-to-high in one direction.",
      "source": "§2.10 Colour · pp. 42–43 · PDF 28 · Fig. 2.10-2",
      "status": "current"
    },
    {
      "id": "MSW-2.10-03",
      "name": "Diverging colours",
      "section": "2.10",
      "statement": "For ordinal or classed numerical data increasing away from a critical midpoint, use a diverging scheme.",
      "original": "Use a diverging colour scheme for ordinal data or classed numerical data with an increase in two directions away from a critical value (e.g., zero, the mean or median).",
      "source": "§2.10 Colour · pp. 42–43 · PDF 28 · Fig. 2.10-3",
      "status": "current"
    },
    {
      "id": "MSW-2.10-04",
      "name": "Qualitative colours",
      "section": "2.10",
      "statement": "For unordered nominal classes use a qualitative colour scheme.",
      "original": "Use a qualitative colour scheme for nominal data with no apparent ranked order (e.g., mode).",
      "source": "§2.10 Colour · pp. 42–43 · PDF 28 · Fig. 2.10-4",
      "status": "current"
    },
    {
      "id": "MSW-2.10-05",
      "name": "Avoid spectral order",
      "section": "2.10",
      "statement": "Avoid spectral schemes for ordered or numerical data unless greens are removed.",
      "original": "Do not use a spectral colour scheme to map ordinal or numerical data, unless removing greens, to account for colour vision deficiency.",
      "source": "§2.10 Colour · pp. 42–43 · PDF 28 · Fig. 2.10-4",
      "status": "current"
    },
    {
      "id": "MSW-2.11-01",
      "name": "Natural feature typeface",
      "section": "2.11",
      "statement": "Serif faces are recommended for natural features.",
      "original": "Serif typefaces are recommended for natural features (e.g., deserts, mountain ranges, water bodies) as the serif embellishments mimicking handwriting evoke the uneven edges of the natural environment.",
      "source": "§2.11 Typography · pp. 44–45 · PDF 29",
      "status": "current"
    },
    {
      "id": "MSW-2.11-02",
      "name": "Cultural feature typeface",
      "section": "2.11",
      "statement": "Sans serif faces are recommended for cultural features.",
      "original": "Sans serif typefaces are recommended for cultural features (e.g., buildings, roads, political units) as the clean lines evoke the built environment.",
      "source": "§2.11 Typography · pp. 44–45 · PDF 29",
      "status": "current"
    },
    {
      "id": "MSW-2.11-06",
      "name": "Point label direction",
      "section": "2.11",
      "statement": "Set point labels horizontally or along the graticule.",
      "original": "For point labels, label horizontally or curved with the graticule, with the label slightly misaligned above or below the point to avoid the reading of the point feature as a text character.",
      "source": "§2.11 Typography · pp. 44–45 · PDF 29",
      "status": "current"
    },
    {
      "id": "MSW-2.11-10",
      "name": "Area label direction",
      "section": "2.11",
      "statement": "Label polygons horizontally or along the major axis, spacing characters to fill the area.",
      "original": "For polygon labels, label horizontally or as a curve along the major axis of the polygon, changing the spacing between characters to fill the available space.",
      "source": "§2.11 Typography · pp. 44–45 · PDF 29",
      "status": "current"
    },
    {
      "id": "MSW-2.11-11",
      "name": "Label size by purpose",
      "section": "2.11",
      "statement": "Avoid sizing labels to fit available space alone.",
      "original": "Avoid changing the size of the label based on the available space as this biases the eye towards these larger regions.",
      "source": "§2.11 Typography · pp. 44–45 · PDF 29",
      "status": "current"
    },
    {
      "id": "MSW-2.13-02",
      "name": "Layout aspect",
      "section": "2.13",
      "statement": "Match layout aspect to the dominant axis of the mapped geography.",
      "original": "Accordingly, the aspect ratio (horizontal versus vertical dimensions of the layout) should match the dominant axis of the mapped geography (e.g., portrait for South America, landscape for Australia).",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "status": "current"
    },
    {
      "id": "MSW-2.15-01",
      "name": "Missing versus zero",
      "section": "2.15",
      "statement": "Differentiate missing data from measured zero.",
      "original": "Missing data and zero should be symbolized differently in the map (Figure 2.15-1).",
      "source": "§2.15 Missing Data & Representing Uncertainty · pp. 52–53 · PDF 33",
      "status": "current"
    },
    {
      "id": "MSW-2.15-02",
      "name": "Older data marking",
      "section": "2.15",
      "statement": "Mark locations mapped with older observations using a special symbol or footnote.",
      "original": "A special symbol or footnote should be included to denote locations mapped with older data.",
      "source": "§2.15 Missing Data & Representing Uncertainty · pp. 52–53 · PDF 33",
      "status": "current"
    },
    {
      "id": "MSW-3.3-01",
      "name": "Normalize choropleth",
      "section": "3.3",
      "statement": "Normalize absolute values to relative values on choropleth maps.",
      "original": "Therefore, absolute values must be normalized into relative values on choropleth maps to ensure comparability across enumeration units of different size and shape (Figure 3.3-1).",
      "source": "§3.3 Choropleth Maps · pp. 62–63 · PDF 38",
      "status": "current"
    },
    {
      "id": "MSW-3.3-02",
      "name": "Choropleth projection",
      "section": "3.3",
      "statement": "Use an equal-area projection for choropleth maps.",
      "original": "Relatedly, choropleth maps also require an equivalent projection to preserve the relative amounts of colours across the map.",
      "source": "§3.3 Choropleth Maps · pp. 62–63 · PDF 38",
      "status": "current"
    },
    {
      "id": "MSW-3.4-01",
      "name": "Symbol overlap order",
      "section": "3.4",
      "statement": "Place smaller overlapping proportional symbols above larger symbols.",
      "original": "Two common strategies for managing overlap include the use of transparency or the use of an outer symbol stroke (the latter is used in Figure 3.4-1), with smaller symbols placed on top of larger ones; the two strategies should not be used together to maintain legibility.",
      "source": "§3.4 Proportional Symbol Maps · pp. 64–65 · PDF 39",
      "status": "current"
    },
    {
      "id": "MSW-3.4-02",
      "name": "Overlap treatment",
      "section": "3.4",
      "statement": "Avoid using transparency and an outer stroke together to resolve proportional-symbol overlap.",
      "original": "Two common strategies for managing overlap include the use of transparency or the use of an outer symbol stroke (the latter is used in Figure 3.4-1), with smaller symbols placed on top of larger ones; the two strategies should not be used together to maintain legibility.",
      "source": "§3.4 Proportional Symbol Maps · pp. 64–65 · PDF 39",
      "status": "current"
    },
    {
      "id": "MSW-3.6-01",
      "name": "SDG legend context",
      "section": "3.6",
      "statement": "State location, attribute and time in SDG legend titles instead of relying on the indicator number alone.",
      "original": "To this end, the legend title for SDG maps should restate the full location, attribute, and temporal context (see Section 1.2) rather than or in addition to listing a specific indicator number to prevent look-up.",
      "source": "§3.6 Map Legends · pp. 68–69 · PDF 41",
      "status": "current"
    },
    {
      "id": "MSW-3.6-03",
      "name": "Complete class legend",
      "section": "3.6",
      "statement": "Include every symbol of a classed thematic scheme in the legend.",
      "original": "For thematic maps, every symbol in a classed scheme should be included in the legend, but only three to four representative symbols need to be included for an unclassed scheme (see Section 1.9).",
      "source": "§3.6 Map Legends · pp. 68–69 · PDF 41",
      "status": "current"
    },
    {
      "id": "MSW-3.6-05",
      "name": "Nominal legend gaps",
      "section": "3.6",
      "statement": "Leave gaps between nominal legend items to indicate discrete categories.",
      "original": "Nominal thematic maps depicting qualitative data should include gaps between legend items to evoke a metaphor of discrete categories, while choropleth, proportional symbol, etc., maps depicting quantitative values should not include gaps to evoke a metaphor of a continuous number line, even when classed.",
      "source": "§3.6 Map Legends · pp. 68–69 · PDF 41",
      "status": "current"
    },
    {
      "id": "MSW-3.6-06",
      "name": "Quantitative legend continuity",
      "section": "3.6",
      "statement": "Avoid gaps between quantitative legend items, even for classed data.",
      "original": "Nominal thematic maps depicting qualitative data should include gaps between legend items to evoke a metaphor of discrete categories, while choropleth, proportional symbol, etc., maps depicting quantitative values should not include gaps to evoke a metaphor of a continuous number line, even when classed.",
      "source": "§3.6 Map Legends · pp. 68–69 · PDF 41",
      "status": "current"
    },
    {
      "id": "MSW-3.6-07",
      "name": "Vertical legend order",
      "section": "3.6",
      "statement": "Put the lowest quantitative value at the bottom of a vertical legend.",
      "original": "Quantitative thematic maps also should evoke a “more equals higher” metaphor by placing the lowest value on the bottom when legend items are stacked vertically.",
      "source": "§3.6 Map Legends · pp. 68–69 · PDF 41",
      "status": "current"
    },
    {
      "id": "MSW-3.7-01",
      "name": "Bivariate legend axes",
      "section": "3.7",
      "statement": "Show all bivariate symbol combinations using X and Y axes.",
      "original": "Bivariate map legends should be plotted with X- and Y-axes to show all possible symbol combinations (Figure 3.7-1) and, thus, inform how each symbol combination should be read in the resulting map.",
      "source": "§3.7 Bivariate Maps · pp. 70–71 · PDF 42",
      "status": "current"
    },
    {
      "id": "MSW-3.8-01",
      "name": "Cartogram absolute values",
      "section": "3.8",
      "statement": "Use absolute values for bivariate cartograms in the visual normalization setting described.",
      "original": "Bivariate cartograms should be made using absolute rather than relative values (see Section 1.4), as the equalizing variable “visually normalizes” the variable of interest in the same way relative values are “statistically normalized”.",
      "source": "§3.8 Cartograms · pp. 72–73 · PDF 43",
      "status": "current"
    },
    {
      "id": "MSW-3.11-02",
      "name": "Order bars by value",
      "section": "3.11",
      "statement": "Order indicator bars by value, ascending or descending, rather than alphabetically.",
      "original": "The bars should be ordered from high-to-low or low-to-high, not alphabetically.",
      "source": "§3.11 Univariate Diagrams · pp. 78–79 · PDF 46",
      "status": "current"
    },
    {
      "id": "MSW-3.11-03",
      "name": "Avoid 3D bars",
      "section": "3.11",
      "statement": "Avoid three-dimensional bar charts.",
      "original": "Three-dimensional (3D) bar charts are not recommended, as the perspective makes it difficult to correctly read and compare bar heights or lengths (see Section 2.8).",
      "source": "§3.11 Univariate Diagrams · pp. 78–79 · PDF 46",
      "status": "current"
    },
    {
      "id": "MSW-3.12-01",
      "name": "Pie shares total 100%",
      "section": "3.12",
      "statement": "Avoid pie charts whose shares do not total 100 percent.",
      "original": "Additional common mistakes with pie charts include using percentages that do not add up to 100 per cent and depicting pie charts in 3D (as with bar charts; see Section 2.8), as the perspective distorts the orientation angles and, thus, the represented values.",
      "source": "§3.12 Comparative Diagrams · pp. 80–81 · PDF 47",
      "status": "current"
    },
    {
      "id": "MSW-3.12-02",
      "name": "Avoid 3D pies",
      "section": "3.12",
      "statement": "Avoid three-dimensional pie charts.",
      "original": "Additional common mistakes with pie charts include using percentages that do not add up to 100 per cent and depicting pie charts in 3D (as with bar charts; see Section 2.8), as the perspective distorts the orientation angles and, thus, the represented values.",
      "source": "§3.12 Comparative Diagrams · pp. 80–81 · PDF 47",
      "status": "current"
    },
    {
      "id": "MSW-4.2-02",
      "name": "Machine-readable text",
      "section": "4.2",
      "statement": "Use concise machine-readable text to support screen readers and translation.",
      "original": "Recommendations for interactive, web, and mobile map design include the following: organize content with clear hierarchy and navigation, use concise and machine-readable text to support screen readers and multilingual translation, provide alternative text descriptions and video captions, update messaging for interactive maps to reflect the current map display, and support multimodal user input (e.g., speech or eye-recognition).",
      "source": "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53",
      "status": "current"
    },
    {
      "id": "MSW-4.2-03",
      "name": "Alternative text",
      "section": "4.2",
      "statement": "Provide alternative text descriptions.",
      "original": "Recommendations for interactive, web, and mobile map design include the following: organize content with clear hierarchy and navigation, use concise and machine-readable text to support screen readers and multilingual translation, provide alternative text descriptions and video captions, update messaging for interactive maps to reflect the current map display, and support multimodal user input (e.g., speech or eye-recognition).",
      "source": "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53",
      "status": "current"
    },
    {
      "id": "MSW-4.2-04",
      "name": "Video captions",
      "section": "4.2",
      "statement": "Provide captions for video.",
      "original": "Recommendations for interactive, web, and mobile map design include the following: organize content with clear hierarchy and navigation, use concise and machine-readable text to support screen readers and multilingual translation, provide alternative text descriptions and video captions, update messaging for interactive maps to reflect the current map display, and support multimodal user input (e.g., speech or eye-recognition).",
      "source": "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53",
      "status": "current"
    },
    {
      "id": "MSW-4.2-07",
      "name": "Figure-ground contrast",
      "section": "4.2",
      "statement": "Use at least 4.5:1 contrast between figure and ground.",
      "original": "To create visually accessible maps (Figures 4.2-1 and 4.2-2), use a contrast ratio—or difference in colour value—of at least 4.5:1 between figure and ground (see Section 2.13), with 7:1 often used for text against background.",
      "source": "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53",
      "status": "current"
    },
    {
      "id": "MSW-4.2-09",
      "name": "Print text size",
      "section": "4.2",
      "statement": "Use a minimum type size of 6 points in print.",
      "original": "Further, set a minimum of 6-point and 10-point type sizes (see Section 2.11) for print versus screen, respectively, given their differences in display resolution.",
      "source": "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53",
      "status": "current"
    },
    {
      "id": "MSW-4.2-10",
      "name": "Screen text size",
      "section": "4.2",
      "statement": "Use a minimum type size of 10 points on screen.",
      "original": "Further, set a minimum of 6-point and 10-point type sizes (see Section 2.11) for print versus screen, respectively, given their differences in display resolution.",
      "source": "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53",
      "status": "current"
    },
    {
      "id": "MSW-4.6-01",
      "name": "Follow user location",
      "section": "4.6",
      "statement": "For mobile-first location-centred mapping, update the centre as the user moves.",
      "original": "For mobile-first projections (see Section 2.4 and Section 2.5), centre the map on the user’s location, updating while moving.",
      "source": "§4.6 Mobile Maps & Responsive Design · pp. 100–101 · PDF 57",
      "status": "current"
    },
    {
      "id": "MSW-4.6-02",
      "name": "Forward-up rotation",
      "section": "4.6",
      "statement": "Support rotation to a forward-up view on mobile.",
      "original": "Also support the reproject operator (see Section 4.4) to rotate the map so that “forward” rather than “north” is “up”.",
      "source": "§4.6 Mobile Maps & Responsive Design · pp. 100–101 · PDF 57",
      "status": "current"
    },
    {
      "id": "MSW-4.6-07",
      "name": "Touch manipulation",
      "section": "4.6",
      "statement": "Support touch-based direct manipulation.",
      "original": "Finally, support touch-based direct manipulation for mobile-first interaction (see Section 4.3) such as single-tap to retrieve, pinch or double-tap to zoom, grab-and-drag to pan, and finger-twist to rotate.",
      "source": "§4.6 Mobile Maps & Responsive Design · pp. 100–101 · PDF 57",
      "status": "current"
    },
    {
      "id": "MSW-4.6-08",
      "name": "Bottom control ribbon",
      "section": "4.6",
      "statement": "For one-handed interaction place configuration controls in a small bottom ribbon.",
      "original": "Place configuration controls in a small ribbon along the bottom of the layout for one-handed, thumb-based interactions.",
      "source": "§4.6 Mobile Maps & Responsive Design · pp. 100–101 · PDF 57",
      "status": "current"
    },
    {
      "id": "MSW-4.6-09",
      "name": "Advanced control dialog",
      "section": "4.6",
      "statement": "When bottom controls are activated, open a full-map dialog with advanced widgets.",
      "original": "When bottom controls are activated, open a dialog window with advanced widgets that fully covers the map.",
      "source": "§4.6 Mobile Maps & Responsive Design · pp. 100–101 · PDF 57",
      "status": "current"
    },
    {
      "id": "MSW-4.6-10",
      "name": "Context control placement",
      "section": "4.6",
      "statement": "Keep context controls away from the bottom.",
      "original": "Place context controls away from the bottom, encouraging direct manipulation of the map itself.",
      "source": "§4.6 Mobile Maps & Responsive Design · pp. 100–101 · PDF 57",
      "status": "current"
    },
    {
      "id": "MSW-4.8-02",
      "name": "Temporal legend",
      "section": "4.8",
      "statement": "Use a temporal legend to relate display time to real time.",
      "original": "Finally, missing data in a time series is common, which can distort the temporal scale if display gaps are not maintained in animation (Figure 4.8-1) The relationship between real-world and display time in temporal animation should be communicated through a temporal legend, such as a timeline or clock.",
      "source": "§4.8 Animation · pp. 104–105 · PDF 59",
      "status": "current"
    },
    {
      "id": "MSW-4.11-01",
      "name": "Atlas gutter placement",
      "section": "4.11",
      "statement": "Centre the projection so that the atlas gutter crosses negative space.",
      "original": "Projections should be centred so that the gutter slices the map in negative space (see Section 2.5), such as the ocean for a world map on landbased SDG indicators.",
      "source": "§4.11 Atlases · pp. 110–111 · PDF 62",
      "status": "current"
    },
    {
      "id": "MSW-4.11-02",
      "name": "Atlas spread grid",
      "section": "4.11",
      "statement": "Organize atlas spreads on a regular row or column grid.",
      "original": "The atlas spread also should be organized into a regular grid of columns and/or rows, such as the 8-column grid used in this smaller A5- size book or a 12-column grid for larger print publications and responsive design for mobile maps (see Section 4.6).",
      "source": "§4.11 Atlases · pp. 110–111 · PDF 62",
      "status": "current"
    },
    {
      "id": "CAND-01",
      "name": "Consistent time series",
      "section": "3.9",
      "statement": "Keep projection, classification, and symbols consistent across time-series small multiples.",
      "original": "The adjacent maps are held consistent for projection, classification, symbolization, etc., but vary in the depicted time stamp or interval from the time series.",
      "source": "§3.9 Maps & Time · pp. 74–75 · PDF 44",
      "note": "New candidate; applies to comparable time-series maps.",
      "status": "candidate"
    },
    {
      "id": "CAND-02",
      "name": "Clear subject & symbols",
      "section": "2.13",
      "statement": "Make the map subject and the meaning of its symbols immediately understandable.",
      "original": "The user should immediately understand what the map is about (external identification realized via the map title) and how the topic is expressed (internal identification via the legend).",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "note": "Descriptive candidate; related to MSW-3.6-01.",
      "status": "candidate"
    },
    {
      "id": "CAND-03",
      "name": "Visible small islands",
      "section": "3.3",
      "statement": "Keep relevant small island states visible on world choropleth maps.",
      "original": "A point symbol, shaded following the choropleth classification scheme, can be added atop SIDS to ensure they remain visible in choropleth maps.",
      "source": "§3.3 Choropleth Maps · pp. 62–63 · PDF 38",
      "note": "Conditional candidate; a point symbol is one possible remedy.",
      "status": "candidate"
    },
    {
      "id": "CAND-04",
      "name": "Zero-centred change",
      "section": "3.9",
      "statement": "Center a positive/negative change map’s diverging scheme on zero change.",
      "original": "The per cent change then is represented intrinsically with a diverging colour scheme centred on zero per cent change.",
      "source": "§3.9 Maps & Time · pp. 74–75 · PDF 44",
      "note": "Specific application of MSW-2.10-03; do not count twice.",
      "status": "candidate"
    },
    {
      "id": "CAND-05",
      "name": "Colour-vision support",
      "section": "4.2",
      "statement": "Avoid relying solely on colour combinations that some readers cannot distinguish.",
      "original": "Avoid relying on colour hue combinations that are indiscernible by individuals with colour vision deficiency, such as red and green, by choosing colour-safe schemes or redundantly encoding information with additional, non-colour visual variables.",
      "source": "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53",
      "note": "Image screening followed by simulation or human review.",
      "status": "candidate"
    },
    {
      "id": "CAND-06",
      "name": "Map prominence",
      "section": "2.13",
      "statement": "For a conventional static layout, give the map enough space and place it near the optical centre.",
      "original": "In traditional cartographic design, the map is placed as large as possible in the optical centre of the layout to optimize the provided detail.",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "note": "Descriptive candidate; traditional static layouts only.",
      "status": "candidate"
    },
    {
      "id": "CAND-07",
      "name": "Use negative space",
      "section": "2.13",
      "statement": "Place supporting elements in the negative space created by the mapped area where possible.",
      "original": "Other map elements then are placed in the negative space created by the shape of the mapped area (e.g., to the bottom-left in Figure 2.13-1), rather than shrinking or offsetting the map to free space for other elements.",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "note": "Descriptive candidate; compare map space and supporting elements.",
      "status": "candidate"
    },
    {
      "id": "CAND-08",
      "name": "Balanced spacing",
      "section": "2.13",
      "statement": "Keep negative space between map elements balanced and consistent.",
      "original": "Typically, neatlines that separate map elements into different frames are not needed if the amount of negative space between map elements remains consistent, resulting in a more aesthetically-pleasing, fluid layout.",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "note": "Descriptive candidate; the book does not prohibit neatlines.",
      "status": "candidate"
    },
    {
      "id": "CAND-09",
      "name": "Figure–ground hierarchy",
      "section": "2.13",
      "statement": "Let important map features rise to the foreground while supporting features recede.",
      "original": "Specifically, the most important map features should rise to the foreground, described as the figure in the visual hierarchy, while increasingly less important map features should recede to the background, or ground.",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "note": "Descriptive candidate; requires the map's topic or purpose.",
      "status": "candidate"
    },
    {
      "id": "CAND-10",
      "name": "Hierarchy follows meaning",
      "section": "2.13",
      "statement": "Match visual emphasis to the intellectual importance of map features.",
      "original": "Thus, it is useful first to rank all map features and map elements into an intellectual hierarchy of importance and then establish figure-ground relationships among map features and elements based on the intellectual hierarchy.",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "note": "Related to CAND-09; treat as one evaluation family to avoid duplicate scoring.",
      "status": "candidate"
    },
    {
      "id": "CAND-11",
      "name": "Annotation emphasis",
      "section": "2.13",
      "statement": "Use labels or annotations when they help highlight important map features.",
      "original": "Labels and annotations often are added at the top of the visual hierarchy to further accent the most important features in the map.",
      "source": "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31",
      "note": "Optional design technique, not a requirement for every map.",
      "status": "candidate"
    }
  ]
};
