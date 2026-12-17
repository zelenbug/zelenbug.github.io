#you are free to steal and modify this code! it kinda sucks lol
#https://www.geeksforgeeks.org/python/python-list-files-in-a-directory/
import os
file = "pics.html"
#empties file to overwrite it
empty = open(file, "w", encoding="utf-8")
empty.write("")
#overwrites it
with open(file, "a", encoding="utf-8") as f:
    print('''<!DOCTYPE html><html><head>
<title>Metazo customization</title>
<link rel="stylesheet" href="style.css"></head><body>
<div class="container">
<div class="header"></div>
<div id="main">
Customization and other images for the Metazo Species mod | <a href="../mods.html">My other mods</a><br>
Navigation: <a href="#species">Species customization</a> | <a href="#clothes">Clothes</a>
<hr>''', file=f)

    print('<h2 id="species">Species customization</h2>Some nitty-gritty details: they\'re layered in the order of pattern, face detail, head detail. Respectively these are internally the hair, facial hair, and facial mask layers, and the latter two layer over the rest of the body (but not the frontarm). Every example is shown on the malebody', file=f)
    
    print('<h3>Head detail</h3>', file=f)
    for filename in os.listdir('hair'):
        if filename.endswith(".png"):
            propername = filename.replace('.png', '')
            print('<div class="x43 picture"><img loading="lazy" src="hair/', filename, '"><br>', propername, '</div>', sep="", file=f)
    
    print('<h3>Face detail</h3>', file=f)
    for filename in os.listdir('face'):
        if filename.endswith(".png"):
            propername = filename.replace('.png', '')
            print('<div class="x43 picture"><img loading="lazy" src="face/', filename, '"><br>', propername, '</div>', sep="", file=f)
    
    print('<h3>Pattern</h3>', file=f)
    for filename in os.listdir('pattern'):
        if filename.endswith(".png"):
            propername = filename.replace('.png', '')
            print('<div class="x43 picture"><img loading="lazy" src="pattern/', filename, '"><br>', propername, '</div>', sep="", file=f)
    
    print('<h3>Combined</h3>(Order: head detail, face detail, pattern)<br>', file=f)
    for filename in os.listdir('combined'):
        if filename.endswith(".png"):
            propername = filename.replace('.png', '')
            propername = propername.replace(' ', '<br>')
            print('<div class="x43 picture"><img loading="lazy" src="combined/', filename, '"><br>', propername, '</div>', sep="", file=f)
            
    print('<h3>Species colors</h3><div class="scrolly" style="width: 150px; height: 150px;"><img loading="lazy" src="metacolors.png" style="width: 120px"></div>', sep="", file=f)
    
    print('<hr>', file=f)
    print('<h2 id="clothes">Clothes</h2>Names are from folder names in items/armors/metazo/<br>', file=f)
    
    for filename in os.listdir('clothes'):
        if filename.endswith(".png"):
            propername = filename.replace('.png', '')
            print('<div class="x43 picture"><img loading="lazy" src="clothes/', filename, '"><br>', propername, '</div>', sep="", file=f)
            
    #and this prints other pictures
    print('<h3>Other stuff</h3><div class="picture"><img loading="lazy" src="colors.png" style="width: 862px"><br>Unique clothes colors</div>', sep="", file=f)
    
    #list of files
    print('''<div class="scrolly" style="max-height: 50vh;"><table>
<tr><th>File path</th><th>Folder</th><th>Filename</th><th>Real name</th><tr>
<tr><td>items/armors</td><td>default_autumn</td><td>metazoautumnchest</td><td>Autumn Jacket</td></tr>
<tr><td>items/armors</td><td>default_autumn</td><td>metazoautumnlegs</td><td>Autumn Pants</td></tr>
<tr><td>items/armors</td><td>default_spring</td><td>metazospringchest</td><td>Spring Shirt</td></tr>
<tr><td>items/armors</td><td>default_spring</td><td>metazospringlegs</td><td>Spring Pants</td></tr>
<tr><td>items/armors</td><td>default_summer</td><td>metazosummerchest</td><td>Summer Shirt</td></tr>
<tr><td>items/armors</td><td>default_summer</td><td>metazosummerlegs</td><td>Summer Skirt</td></tr>
<tr><td>items/armors</td><td>default_winter</td><td>metazowinterchest</td><td>Winter Jacket</td></tr>
<tr><td>items/armors</td><td>default_winter</td><td>metazowinterlegs</td><td>Winter Pants</td></tr>
</table></div>
''', file=f)

    #rest of the html file
    print('</div><div class="footer"></div></div></body></html>', end='', file=f)