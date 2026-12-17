import os
#https://stackoverflow.com/questions/2170900/get-first-list-index-containing-sub-string
def index_containing_substring(the_list, substring):
    for i, s in enumerate(the_list):
        if substring in s:
              return i
    return -1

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

#print('prints description and colors for a material theme paint\neverything is read from read.txt so just edit that and then run the script again')
while True:
    os.system("cls") #clears previous output
    contents = open('read.txt', encoding='utf-8')
    lines = contents.readlines()
    
    #finds description --------------------------------------
    
    descindex = index_containing_substring(lines, 'string16 description')
    description = lines[descindex].replace('\n', '')
    description = description.replace('string16 description ', '')
    print('<span class="miscinfo">', description, '</span>', sep='')
    
    print('</td><td>\n<div class="scrolly"><table class="themepaints"><tr><th>paintThemePaints</th><th>paintThemeColor1s</th><th>paintThemeColor2s</th></tr>')
    
    #indexes, finds amount of paints --------------------------------------
    
    indcolor1s = index_containing_substring(lines, 'colorRGBs paintThemeColor1s')
    indcolor2s = index_containing_substring(lines, 'colorRGBs paintThemeColor2s')
    indpaints = index_containing_substring(lines, 'keys paintThemePaints')
    amt = indcolor2s - indcolor1s - 2
    
    #loops through each
    for i in range (amt):
        i=i+1
        
        #paint name
        paint=lines[indpaints+i].replace('\n', '').strip()
        paint=paint.replace('animations~', '0x00000000') #replaces the hash with what it actually uses
        print('<tr><td>', paint, sep='', end='')
        
        #paint color 1
        color1=lines[indcolor1s+i].replace('\n', '').strip()
        print('</td><td>', color1, sep='', end='')
        
        #color 1 converted
        color1hex = convertcolor(color1)
        print('<div class="color" style="--c: ', color1hex, sep='', end='')
        
        #paint color 2
        color2=lines[indcolor2s+i].replace('\n', '').strip()
        print('"></td><td>', color2, sep='', end='')
        
        #color 2 converted
        color2hex = convertcolor(color2)
        print('<div class="color" style="--c: ', color2hex, sep='', end='')
        
        #rest
        print('"></td></tr>')
    
    blab=str(input('\n------------------------------------------------------\n\ninput anything to repeat>>'))