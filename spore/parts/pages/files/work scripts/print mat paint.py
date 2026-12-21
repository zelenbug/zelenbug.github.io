import os
#https://stackoverflow.com/questions/2170900/get-first-list-index-containing-sub-string
def index_containing_substring(the_list, substring):
    for i, s in enumerate(the_list):
        if substring in s:
              return i
    return -1

#right i can like. do functions
def convertcolor(original):
    original=original.replace('(', '')
    original=original.replace(')', '')
    splitting = original.split(',')
    redsplit = splitting[0]
    greensplit = splitting[1]
    bluesplit = splitting[2]
    red = round(float(redsplit)*255)
    green = round(float(greensplit)*255)
    blue = round(float(bluesplit)*255)
    redhex = f'{red:02x}'
    greenhex = f'{green:02x}'
    bluehex = f'{blue:02x}'
    return('#'+redhex+greenhex+bluehex)

#print('prints description, colors and modelRigBlockAMTag for a material paint\neverything is read from read.txt so just edit that and then run the script again')
while True:
    os.system("cls") #clears previous output
    contents = open('read.txt', encoding='utf-8')
    lines = contents.readlines()
    
    #finds description --------------------------------------
    
    #WHY CANT I JUST descindex = lines.index('string16 description')
    descindex = index_containing_substring(lines, 'string16 description')
    description = lines[descindex].replace('\n', '')
    description = description.replace('string16 description ', '')
    print('<span class="miscinfo">', description, '</span></div>', sep='')
    
    #finds color 1 --------------------------------------
    
    color1index = index_containing_substring(lines, 'paintMaterialDefaultColor1')
    if color1index != -1: #checks if the paint has a color at all
        color1 = lines[color1index].replace('\n', '')
        color1 = color1.replace('colorRGB paintMaterialDefaultColor1 ', '')
        color1hex = convertcolor(color1)
        print('<b>Color 1:</b> ', color1, ' <div class="color" style="--c: ', color1hex, '"></div><br><span class="miscinfo">', sep='')
    else:
        print('<b>Color 1:</b> -<br><span class="miscinfo">', sep='')
    
    #finds blend factor 1 --------------------------------------
    
    blend1index = index_containing_substring(lines, 'paintMaterialCol1BlendFactor')
    if blend1index != -1:
        blend1 = lines[blend1index].replace('\n', '')
        blend1 = blend1.replace('float paintMaterialCol1BlendFactor ', '')
        print('<b>Blend factor:</b> ', blend1, '</span><br>', sep='')
    else:
        print('<b>Blend factor:</b> - </span><br>', sep='')
    
    #finds color 2 --------------------------------------
    
    color2index = index_containing_substring(lines, 'paintMaterialDefaultColor2')
    if color2index != -1:
        color2 = lines[color2index].replace('\n', '')
        color2 = color2.replace('colorRGB paintMaterialDefaultColor2 ', '')
        color2hex = convertcolor(color2)
        print('<b>Color 2:</b> ', color2, ' <div class="color" style="--c: ', color2hex, '"></div><br><span class="miscinfo">', sep='')
    else:
        print('<b>Color 2:</b> -<br><span class="miscinfo">', sep='')
    
    #finds blend factor 2 --------------------------------------
    
    blend2index = index_containing_substring(lines, 'paintMaterialCol2BlendFactor')
    if blend2index != -1:
        blend2 = lines[blend2index].replace('\n', '')
        blend2 = blend2.replace('float paintMaterialCol2BlendFactor ', '')
        print('<b>Blend factor:</b> ', blend2, '</span>', sep='')
    else:
        print('<b>Blend factor:</b> - </span><br>', sep='')
    
    print('<hr><span class="miscinfo">')
    
    #finds modelRigBlockAMTag --------------------------------------
    
    amtagindex = index_containing_substring(lines, 'modelRigBlockAMTag')
    amtag = lines[amtagindex].replace('\n', '')
    amtag = amtag.replace('string16 modelRigBlockAMTag ', '')
    print('<b>modelRigBlockAMTag:</b> ', amtag, '<br>', sep='')
    
    blab=str(input('\n------------------------------------------------------\n\ninput anything to repeat>>'))