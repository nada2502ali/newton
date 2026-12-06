SYM="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split()
EN="Hydrogen,Helium,Lithium,Beryllium,Boron,Carbon,Nitrogen,Oxygen,Fluorine,Neon,Sodium,Magnesium,Aluminium,Silicon,Phosphorus,Sulfur,Chlorine,Argon,Potassium,Calcium,Scandium,Titanium,Vanadium,Chromium,Manganese,Iron,Cobalt,Nickel,Copper,Zinc,Gallium,Germanium,Arsenic,Selenium,Bromine,Krypton,Rubidium,Strontium,Yttrium,Zirconium,Niobium,Molybdenum,Technetium,Ruthenium,Rhodium,Palladium,Silver,Cadmium,Indium,Tin,Antimony,Tellurium,Iodine,Xenon,Caesium,Barium,Lanthanum,Cerium,Praseodymium,Neodymium,Promethium,Samarium,Europium,Gadolinium,Terbium,Dysprosium,Holmium,Erbium,Thulium,Ytterbium,Lutetium,Hafnium,Tantalum,Tungsten,Rhenium,Osmium,Iridium,Platinum,Gold,Mercury,Thallium,Lead,Bismuth,Polonium,Astatine,Radon,Francium,Radium,Actinium,Thorium,Protactinium,Uranium,Neptunium,Plutonium,Americium,Curium,Berkelium,Californium,Einsteinium,Fermium,Mendelevium,Nobelium,Lawrencium,Rutherfordium,Dubnium,Seaborgium,Bohrium,Hassium,Meitnerium,Darmstadtium,Roentgenium,Copernicium,Nihonium,Flerovium,Moscovium,Livermorium,Tennessine,Oganesson".split(",")
AR="هيدروجين,هيليوم,ليثيوم,بيريليوم,بورون,كربون,نيتروجين,أكسجين,فلور,نيون,صوديوم,ماغنسيوم,ألومنيوم,سيليكون,فوسفور,كبريت,كلور,أرجون,بوتاسيوم,كالسيوم,سكانديوم,تيتانيوم,فاناديوم,كروم,منغنيز,حديد,كوبالت,نيكل,نحاس,خارصين (زنك),غاليوم,جرمانيوم,زرنيخ,سيلينيوم,بروم,كريبتون,روبيديوم,سترونشيوم,إيتريوم,زركونيوم,نيوبيوم,موليبدنوم,تكنيشيوم,روثينيوم,روديوم,بلاديوم,فضة,كادميوم,إنديوم,قصدير,أنتيمون,تيلوريوم,يود,زينون,سيزيوم,باريوم,لانثانوم,سيريوم,براسيوديميوم,نيوديميوم,بروميثيوم,ساماريوم,يوروبيوم,جادولينيوم,تيربيوم,ديسبروسيوم,هولميوم,إربيوم,ثوليوم,إيتربيوم,لوتيشيوم,هافنيوم,تانتالوم,تنجستن,رينيوم,أوزميوم,إيريديوم,بلاتين,ذهب,زئبق,ثاليوم,رصاص,بزموت,بولونيوم,أستاتين,رادون,فرانسيوم,راديوم,أكتينيوم,ثوريوم,بروتاكتينيوم,يورانيوم,نبتونيوم,بلوتونيوم,أمريسيوم,كوريوم,بركيليوم,كاليفورنيوم,أينشتاينيوم,فيرميوم,مندليفيوم,نوبليوم,لورنسيوم,رذرفورديوم,دوبنيوم,سيبورغيوم,بوريوم,هاسيوم,مايتنريوم,دارمشتاتيوم,رونتجينيوم,كوبرنيسيوم,نيهونيوم,فليروفيوم,موسكوفيوم,ليفرموريوم,تينيسين,أوغانيسون".split(",")
MASS=[1.008,4.0026,6.94,9.0122,10.81,12.011,14.007,15.999,18.998,20.180,22.990,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.630,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.60,126.90,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.50,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,289,293,294,294]
assert len(SYM)==len(EN)==len(AR)==len(MASS)==118,(len(SYM),len(EN),len(AR),len(MASS))
def cat(z):
    if z in(1,6,7,8,15,16,34): return "nonmetal"
    if z in(2,10,18,36,54,86,118): return "noble"
    if z in(3,11,19,37,55,87): return "alkali"
    if z in(4,12,20,38,56,88): return "alkaline"
    if z in(5,14,32,33,51,52): return "metalloid"
    if z in(9,17,35,53,85): return "halogen"
    if 57<=z<=71: return "lanthanide"
    if 89<=z<=103: return "actinide"
    if z in(13,31,49,50,81,82,83,84,113,114,115,116): return "post"
    if z in(109,110,111,112) or z>=104 and z<=108: return "transition"
    return "transition"
def pos(z):
    if z<=2: return (1,1 if z==1 else 18)
    if z<=10: return (2,z-2 if z<=4 else z+8)
    if z<=18: return (3,z-10 if z<=12 else z)
    if z<=36: return (4,z-18)
    if z<=54: return (5,z-36)
    if z<=86:
        if z<=56: return (6,z-54)
        if z<=71: return (9,z-57+3)
        return (6,z-68)
    if z<=88: return (7,z-86)
    if z<=103: return (10,z-89+3)
    return (7,z-100)
ELEMENTS=[]
for i in range(118):
    z=i+1;p,g=pos(z)
    ELEMENTS.append(dict(z=z,sym=SYM[i],en=EN[i],ar=AR[i],mass=MASS[i],cat=cat(z),period=p,group=g))
