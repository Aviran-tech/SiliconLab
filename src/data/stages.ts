export const stages = [
  ['Silicon wafer', 'A single crystal silicon wafer is the starting canvas for integrated circuits.', 'SUBSTRATE'],
  ['Deposition', 'A thin film is deposited to form a conductive or insulating layer.', 'THIN FILM'],
  ['Photolithography', 'Projected light transfers a mask pattern into photoresist.', 'PATTERNING'],
  ['Etching', 'Unprotected material is selectively removed to reveal a surface pattern.', 'SELECTIVE REMOVAL'],
  ['Doping', 'Dopant atoms tune the concentration of charge carriers in silicon.', 'ION IMPLANT'],
  ['Interconnects', 'Metal traces and vias connect devices across stacked routing layers.', 'METAL ROUTING'],
  ['Dicing', 'The wafer is cut along streets into individual rectangular dies.', 'SINGULATION'],
  ['Packaging', 'A die is attached to a substrate and protected by a heat spreader.', 'ASSEMBLY'],
  ['AI accelerator', 'Explore a fictional accelerator package and the parts that connect it.', 'CHIP EXPLORER'],
] as const
