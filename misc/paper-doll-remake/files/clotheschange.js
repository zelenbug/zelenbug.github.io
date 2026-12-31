//implements all clothes. probably coded like butt

//first it has to set the default values for the outfit codes

layer1set = 'layer1remove'
layer2set = 'layer2remove'
layer3set = 'layer3remove'
layer4set = 'layer4default'
layer5set = 'layer5remove'

// ===================================================================================
//layer 1 (hats)   -------------------------------------------------------------------

// empty
function layer1remove() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "none";
document.getElementById("layer1_2").style.backgroundImage = "none";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_used").style.visibility = "hidden";
document.getElementById("layer1_2_used").style.visibility = "hidden";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1remove'
}

//fit 2
function layer1fit2() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_fit2_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_fit2_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_fit2_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "url(files/1_fit2_3.png)";

document.getElementById("layer1_1_hue").value = 66;
document.getElementById("layer1_1_sat").value = 60;
document.getElementById("layer1_1_bri").value = 263;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 70;
document.getElementById("layer1_2_sat").value = 400;
document.getElementById("layer1_2_bri").value = 300;
color_layer1_2();

document.getElementById("layer1_3_hue").value = 0;
document.getElementById("layer1_3_sat").value = 0;
document.getElementById("layer1_3_bri").value = 0;
color_layer1_3();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "visible";

layer1set = 'layer1fit2'
}

//the thing from time for a change
function layer1headband() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_headband_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_headband_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 345;
document.getElementById("layer1_1_sat").value = 30;
document.getElementById("layer1_1_bri").value = 355;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 325;
document.getElementById("layer1_2_sat").value = 60;
document.getElementById("layer1_2_bri").value = 138;
color_layer1_2();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1headband'
}

//fit 5
function layer1fit5() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_fit5_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "none";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 68;
document.getElementById("layer1_1_sat").value = 35;
document.getElementById("layer1_1_bri").value = 350;
color_layer1_1();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "hidden";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1fit5'
}

//biker wig
function layer1biker() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_biker_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_biker_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 68;
document.getElementById("layer1_1_sat").value = 81;
document.getElementById("layer1_1_bri").value = 321;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 69;
document.getElementById("layer1_2_sat").value = 40;
document.getElementById("layer1_2_bri").value = 385;
color_layer1_2();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1biker'
}

//witch hat from dvd cover
function layer1witch() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_witch_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_witch_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_witch_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 0;
document.getElementById("layer1_1_sat").value = 75;
document.getElementById("layer1_1_bri").value = 100;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 150;
document.getElementById("layer1_2_sat").value = 0;
document.getElementById("layer1_2_bri").value = 300;
color_layer1_2();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1witch'
}

//our ancestors the humans
function layer1princess() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_princess_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_princess_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_princess_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "url(files/1_princess_3.png)";

document.getElementById("layer1_1_hue").value = 336;
document.getElementById("layer1_1_sat").value = 27;
document.getElementById("layer1_1_bri").value = 217;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 325;
document.getElementById("layer1_2_sat").value = 50;
document.getElementById("layer1_2_bri").value = 148;
color_layer1_2();

document.getElementById("layer1_3_hue").value = 180;
document.getElementById("layer1_3_sat").value = 15;
document.getElementById("layer1_3_bri").value = 270;
color_layer1_3();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "visible";

layer1set = 'layer1princess'
}

//fit 11
function layer1fit11() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_fit11_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "none";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 74;
document.getElementById("layer1_1_sat").value = 30;
document.getElementById("layer1_1_bri").value = 358;
color_layer1_1();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "hidden";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1fit11'
}

//madame zelza disguise
function layer1flowers() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_flowers_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_flowers_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 58;
document.getElementById("layer1_1_sat").value = 40;
document.getElementById("layer1_1_bri").value = 400;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 314;
document.getElementById("layer1_2_sat").value = 100;
document.getElementById("layer1_2_bri").value = 95;
color_layer1_2();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1flowers'
}

//exercise fit from sweet tooth blues
function layer1exerc() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_exerc_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_exerc_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "none";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 345;
document.getElementById("layer1_1_sat").value = 30;
document.getElementById("layer1_1_bri").value = 270;
color_layer1_1();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "hidden";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1exerc'
}

//operation guinea pig
function layer1hippie() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_hippie_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_hippie_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_hippie_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 77;
document.getElementById("layer1_1_sat").value = 18;
document.getElementById("layer1_1_bri").value = 400;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 150;
document.getElementById("layer1_2_sat").value = 40;
document.getElementById("layer1_2_bri").value = 20;
color_layer1_2();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1hippie'
}

//7th fit
function layer1fit7() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_fit7_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_fit7_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 195;
document.getElementById("layer1_1_sat").value = 35;
document.getElementById("layer1_1_bri").value = 380;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 35;
document.getElementById("layer1_2_sat").value = 20;
document.getElementById("layer1_2_bri").value = 400;
color_layer1_2();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1fit7'
}

//which witch is which
function layer1garden() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_garden_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_garden_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_garden_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 75;
document.getElementById("layer1_1_sat").value = 15;
document.getElementById("layer1_1_bri").value = 380;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 75;
document.getElementById("layer1_2_sat").value = 30;
document.getElementById("layer1_2_bri").value = 340;
color_layer1_2();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1garden'
}

//busy bees
function layer1cowb() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_cowb_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_cowb_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "url(files/1_cowb_2.png)";
document.getElementById("layer1_3").style.backgroundImage = "url(files/1_cowb_3.png)";

document.getElementById("layer1_1_hue").value = 150;
document.getElementById("layer1_1_sat").value = 0;
document.getElementById("layer1_1_bri").value = 300;
color_layer1_1();

document.getElementById("layer1_2_hue").value = 0;
document.getElementById("layer1_2_sat").value = 0;
document.getElementById("layer1_2_bri").value = 0;
color_layer1_2();

document.getElementById("layer1_3_hue").value = 70;
document.getElementById("layer1_3_sat").value = 300;
document.getElementById("layer1_3_bri").value = 300;
color_layer1_3();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "visible";
document.getElementById("layer1_3_used").style.visibility = "visible";

layer1set = 'layer1cowb'
}

//also which witch is which & others
function layer1womanidk() {
document.getElementById("layer1_0").style.backgroundImage = "none";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_womanidk_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "none";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 71;
document.getElementById("layer1_1_sat").value = 25;
document.getElementById("layer1_1_bri").value = 370;
color_layer1_1();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "hidden";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1womanidk'
}

//golf fit from rip van etno
function layer1golf() {
document.getElementById("layer1_0").style.backgroundImage = "url(files/1_golf_0.png)";
document.getElementById("layer1_1").style.backgroundImage = "url(files/1_golf_1.png)";
document.getElementById("layer1_2").style.backgroundImage = "none";
document.getElementById("layer1_3").style.backgroundImage = "none";

document.getElementById("layer1_1_hue").value = 173;
document.getElementById("layer1_1_sat").value = 5;
document.getElementById("layer1_1_bri").value = 280;
color_layer1_1();

document.getElementById("layer1_1_used").style.visibility = "visible";
document.getElementById("layer1_2_used").style.visibility = "hidden";
document.getElementById("layer1_3_used").style.visibility = "hidden";

layer1set = 'layer1golf'
}

//layer 1 (hats)   -------------------------------------------------------------------
// ===================================================================================
//layer 2 (coats)  -------------------------------------------------------------------

// empty
function layer2remove() {
document.getElementById("layer2_0").style.backgroundImage = "none";
document.getElementById("layer2_1").style.backgroundImage = "none";
document.getElementById("layer2_2").style.backgroundImage = "none";
document.getElementById("layer2_3").style.backgroundImage = "none";

document.getElementById("layer2_1_used").style.visibility = "hidden";
document.getElementById("layer2_2_used").style.visibility = "hidden";
document.getElementById("layer2_3_used").style.visibility = "hidden";

layer2set = 'layer2remove'
}

//fit 5
function layer2fit5() {
document.getElementById("layer2_0").style.backgroundImage = "url(files/2_fit5_0.png)";
document.getElementById("layer2_1").style.backgroundImage = "url(files/2_fit5_1.png)";
document.getElementById("layer2_2").style.backgroundImage = "url(files/2_fit5_2.png)";
document.getElementById("layer2_3").style.backgroundImage = "none";

document.getElementById("layer2_1_hue").value = 215;
document.getElementById("layer2_1_sat").value = 110;
document.getElementById("layer2_1_bri").value = 66;
color_layer2_1();

document.getElementById("layer2_2_hue").value = 250;
document.getElementById("layer2_2_sat").value = 400;
document.getElementById("layer2_2_bri").value = 60;
color_layer2_2();

document.getElementById("layer2_1_used").style.visibility = "visible";
document.getElementById("layer2_2_used").style.visibility = "visible";
document.getElementById("layer2_3_used").style.visibility = "hidden";

layer2set = 'layer2fit5'
}

//vampire
function layer2vamp() {
document.getElementById("layer2_0").style.backgroundImage = "url(files/2_vamp_0.png)";
document.getElementById("layer2_1").style.backgroundImage = "url(files/2_vamp_1.png)";
document.getElementById("layer2_2").style.backgroundImage = "url(files/2_vamp_2.png)";
document.getElementById("layer2_3").style.backgroundImage = "none";

document.getElementById("layer2_1_hue").value = 0;
document.getElementById("layer2_1_sat").value = 75;
document.getElementById("layer2_1_bri").value = 100;
color_layer2_1();

document.getElementById("layer2_2_hue").value = 56;
document.getElementById("layer2_2_sat").value = 100;
document.getElementById("layer2_2_bri").value = 200;
color_layer2_2();

document.getElementById("layer2_1_used").style.visibility = "visible";
document.getElementById("layer2_2_used").style.visibility = "visible";
document.getElementById("layer2_3_used").style.visibility = "hidden";

layer2set = 'layer2vamp'
}

//madame zelza disguise
function layer2flowers() {
document.getElementById("layer2_0").style.backgroundImage = "none";
document.getElementById("layer2_1").style.backgroundImage = "url(files/2_flowers_1.png)";
document.getElementById("layer2_2").style.backgroundImage = "url(files/2_flowers_2.png)";
document.getElementById("layer2_3").style.backgroundImage = "url(files/2_flowers_3.png)";

document.getElementById("layer2_1_hue").value = 335;
document.getElementById("layer2_1_sat").value = 75;
document.getElementById("layer2_1_bri").value = 102;
color_layer2_1();

document.getElementById("layer2_2_hue").value = 250;
document.getElementById("layer2_2_sat").value = 14;
document.getElementById("layer2_2_bri").value = 400;
color_layer2_2();

document.getElementById("layer2_3_hue").value = 250;
document.getElementById("layer2_3_sat").value = 14;
document.getElementById("layer2_3_bri").value = 400;
color_layer2_3();

document.getElementById("layer2_1_used").style.visibility = "visible";
document.getElementById("layer2_2_used").style.visibility = "visible";
document.getElementById("layer2_3_used").style.visibility = "visible";

layer2set = 'layer2flowers'
}

//7th fit
function layer2fit7() {
document.getElementById("layer2_0").style.backgroundImage = "none";
document.getElementById("layer2_1").style.backgroundImage = "url(files/2_fit7_1.png)";
document.getElementById("layer2_2").style.backgroundImage = "none";
document.getElementById("layer2_3").style.backgroundImage = "none";

document.getElementById("layer2_1_hue").value = 0;
document.getElementById("layer2_1_sat").value = 60;
document.getElementById("layer2_1_bri").value = 125;
color_layer2_1();

document.getElementById("layer2_1_used").style.visibility = "visible";
document.getElementById("layer2_2_used").style.visibility = "hidden";
document.getElementById("layer2_3_used").style.visibility = "hidden";

layer2set = 'layer2fit7'
}

//18th fit
function layer2fit18() {
document.getElementById("layer2_0").style.backgroundImage = "url(files/2_fit18_0.png)";
document.getElementById("layer2_1").style.backgroundImage = "url(files/2_fit18_1.png)";
document.getElementById("layer2_2").style.backgroundImage = "url(files/2_fit18_2.png)";
document.getElementById("layer2_3").style.backgroundImage = "none";

document.getElementById("layer2_1_hue").value = 45;
document.getElementById("layer2_1_sat").value = 80;
document.getElementById("layer2_1_bri").value = 115;
color_layer2_1();

document.getElementById("layer2_2_hue").value = 150;
document.getElementById("layer2_2_sat").value = 0;
document.getElementById("layer2_2_bri").value = 300;
color_layer2_2();

document.getElementById("layer2_1_used").style.visibility = "visible";
document.getElementById("layer2_2_used").style.visibility = "visible";
document.getElementById("layer2_3_used").style.visibility = "hidden";

layer2set = 'layer2fit18'
}

//which witch is which
function layer2garden() {
document.getElementById("layer2_0").style.backgroundImage = "url(files/2_garden_0.png)";
document.getElementById("layer2_1").style.backgroundImage = "url(files/2_garden_1.png)";
document.getElementById("layer2_2").style.backgroundImage = "url(files/2_garden_2.png)";
document.getElementById("layer2_3").style.backgroundImage = "url(files/2_garden_3.png)";

document.getElementById("layer2_1_hue").value = 45;
document.getElementById("layer2_1_sat").value = 23;
document.getElementById("layer2_1_bri").value = 280;
color_layer2_1();

document.getElementById("layer2_2_hue").value = 66;
document.getElementById("layer2_2_sat").value = 25;
document.getElementById("layer2_2_bri").value = 350;
color_layer2_2();

document.getElementById("layer2_3_hue").value = 70;
document.getElementById("layer2_3_sat").value = 23;
document.getElementById("layer2_3_bri").value = 360;
color_layer2_3();

document.getElementById("layer2_1_used").style.visibility = "visible";
document.getElementById("layer2_2_used").style.visibility = "visible";
document.getElementById("layer2_3_used").style.visibility = "visible";

layer2set = 'layer2garden'
}

//busy bees
function layer2cowb() {
document.getElementById("layer2_0").style.backgroundImage = "url(files/2_cowb_0.png)";
document.getElementById("layer2_1").style.backgroundImage = "url(files/2_cowb_1.png)";
document.getElementById("layer2_2").style.backgroundImage = "none";
document.getElementById("layer2_3").style.backgroundImage = "none";

document.getElementById("layer2_1_hue").value = 0;
document.getElementById("layer2_1_sat").value = 100;
document.getElementById("layer2_1_bri").value = 100;
color_layer2_1();

document.getElementById("layer2_1_used").style.visibility = "visible";
document.getElementById("layer2_2_used").style.visibility = "hidden";
document.getElementById("layer2_3_used").style.visibility = "hidden";

layer2set = 'layer2cowb'
}

//layer 2 (coats)  -------------------------------------------------------------------
// ===================================================================================
//layer 3 (shirts) -------------------------------------------------------------------

// empty
function layer3remove() {
document.getElementById("layer3_0").style.backgroundImage = "none";
document.getElementById("layer3_1").style.backgroundImage = "none";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_used").style.visibility = "hidden";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3remove'
}

//fit 2
function layer3fit2() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_fit2_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_fit2_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_fit2_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 54;
document.getElementById("layer3_1_sat").value = 69;
document.getElementById("layer3_1_bri").value = 376;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 60;
document.getElementById("layer3_2_sat").value = 243;
document.getElementById("layer3_2_bri").value = 205;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3fit2'
}

//fit 6
function layer3fit6() {
document.getElementById("layer3_0").style.backgroundImage = "none";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_fit6_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_fit6_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 325;
document.getElementById("layer3_1_sat").value = 97;
document.getElementById("layer3_1_bri").value = 106;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 150;
document.getElementById("layer3_2_sat").value = 0;
document.getElementById("layer3_2_bri").value = 300;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3fit6'
}

//fit 12
function layer3fit12() {
document.getElementById("layer3_0").style.backgroundImage = "none";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_fit12_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 0;
document.getElementById("layer3_1_sat").value = 100;
document.getElementById("layer3_1_bri").value = 100;
color_layer3_1();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3fit12'
}

//fit 5
function layer3fit5() {
document.getElementById("layer3_0").style.backgroundImage = "none";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_fit5_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 68;
document.getElementById("layer3_1_sat").value = 400;
document.getElementById("layer3_1_bri").value = 350;
color_layer3_1();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3fit5'
}

//alternate shirt for the 5th fit based on the s2 overalls disguise
function layer3turtleneck() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_turtleneck_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_turtleneck_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 58;
document.getElementById("layer3_1_sat").value = 85;
document.getElementById("layer3_1_bri").value = 200;
color_layer3_1();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3turtleneck'
}

//biker shirt
function layer3biker() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_biker_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_biker_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 0;
document.getElementById("layer3_1_sat").value = 0;
document.getElementById("layer3_1_bri").value = 20;
color_layer3_1();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3biker'
}

//from musical chairs
function layer3coatthingy() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_coatthingy_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_coatthingy_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_coatthingy_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 180;
document.getElementById("layer3_1_sat").value = 25;
document.getElementById("layer3_1_bri").value = 330;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 180;
document.getElementById("layer3_2_sat").value = 21;
document.getElementById("layer3_2_bri").value = 262;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3coatthingy'
}

//our ancestors the humans
function layer3princess() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_princess_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_princess_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_princess_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 336;
document.getElementById("layer3_1_sat").value = 27;
document.getElementById("layer3_1_bri").value = 217;
color_layer3_1();                               
                                                
document.getElementById("layer3_2_hue").value = 325;
document.getElementById("layer3_2_sat").value = 50;
document.getElementById("layer3_2_bri").value = 148;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3princess'
}

//fit 11
function layer3fit11() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_fit11_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_fit11_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_fit11_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 69;
document.getElementById("layer3_1_sat").value = 12;
document.getElementById("layer3_1_bri").value = 400;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 60;
document.getElementById("layer3_2_sat").value = 75;
document.getElementById("layer3_2_bri").value = 215;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3fit11'
}

//operation guinea pig
function layer3hippie() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_hippie_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_hippie_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_hippie_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 77;
document.getElementById("layer3_1_sat").value = 18;
document.getElementById("layer3_1_bri").value = 400;
color_layer3_1();                               
                                                
document.getElementById("layer3_2_hue").value = 150;
document.getElementById("layer3_2_sat").value = 40;
document.getElementById("layer3_2_bri").value = 20;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3hippie'
}

//bad luck blues
function layer3blb() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_blb_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_blb_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_blb_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "url(files/3_blb_3.png)";

document.getElementById("layer3_1_hue").value = 0;
document.getElementById("layer3_1_sat").value = 0;
document.getElementById("layer3_1_bri").value = 100;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 330;
document.getElementById("layer3_2_sat").value = 65;
document.getElementById("layer3_2_bri").value = 105;
color_layer3_2();

document.getElementById("layer3_3_hue").value = 206;
document.getElementById("layer3_3_sat").value = 55;
document.getElementById("layer3_3_bri").value = 220;
color_layer3_3();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "visible";

layer3set = 'layer3blb'
}

//7th fit
function layer3fit7() {
document.getElementById("layer3_0").style.backgroundImage = "none";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_fit7_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_fit7_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 195;
document.getElementById("layer3_1_sat").value = 35;
document.getElementById("layer3_1_bri").value = 380;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 35;
document.getElementById("layer3_2_sat").value = 20;
document.getElementById("layer3_2_bri").value = 400;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3fit7'
}

//which witch is which
function layer3garden() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_garden_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_garden_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_garden_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 68;
document.getElementById("layer3_1_sat").value = 40;
document.getElementById("layer3_1_bri").value = 375;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 72;
document.getElementById("layer3_2_sat").value = 55;
document.getElementById("layer3_2_bri").value = 375;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3garden'
}

//busy bees
function layer3cowb() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_cowb_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_cowb_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_cowb_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "url(files/3_cowb_3.png)";

document.getElementById("layer3_1_hue").value = 60;
document.getElementById("layer3_1_sat").value = 90;
document.getElementById("layer3_1_bri").value = 225;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 0;
document.getElementById("layer3_2_sat").value = 120;
document.getElementById("layer3_2_bri").value = 55;
color_layer3_2();

document.getElementById("layer3_3_hue").value = 65;
document.getElementById("layer3_3_sat").value = 55;
document.getElementById("layer3_3_bri").value = 355;
color_layer3_3();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "visible";

layer3set = 'layer3cowb'
}

//also which witch is which & others
function layer3womanidk() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_womanidk_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_womanidk_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 260;
document.getElementById("layer3_1_sat").value = 85;
document.getElementById("layer3_1_bri").value = 53;
color_layer3_1();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3womanidk'
}

//golf fit from rip van etno
function layer3golf() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_golf_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_golf_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 72;
document.getElementById("layer3_1_sat").value = 55;
document.getElementById("layer3_1_bri").value = 375;
color_layer3_1();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3golf'
}

//you cant go home
function layer3swirly() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_swirly_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_swirly_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_swirly_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 335;
document.getElementById("layer3_1_sat").value = 37;
document.getElementById("layer3_1_bri").value = 182;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 185;
document.getElementById("layer3_2_sat").value = 77;
document.getElementById("layer3_2_bri").value = 145;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";

layer3set = 'layer3swirly'
}

//layer 3 (shirts) -------------------------------------------------------------------
// ===================================================================================
//layer 4 (pants)  -------------------------------------------------------------------

// empty
function layer4remove() {
document.getElementById("layer4_0").style.backgroundImage = "none";
document.getElementById("layer4_1").style.backgroundImage = "none";
document.getElementById("layer4_2").style.backgroundImage = "none";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_used").style.visibility = "hidden";
document.getElementById("layer4_2_used").style.visibility = "hidden";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4remove'
}

// default skirt/apron thingy
function layer4default() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_default0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_default1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_default2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 51;
document.getElementById("layer4_1_sat").value = 95;
document.getElementById("layer4_1_bri").value = 270;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 0;
document.getElementById("layer4_2_sat").value = 100;
document.getElementById("layer4_2_bri").value = 57;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4default'
}

//fit 2
function layer4fit2() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_fit2_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_fit2_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "none";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 0;
document.getElementById("layer4_1_sat").value = 19;
document.getElementById("layer4_1_bri").value = 142;
color_layer4_1();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "hidden";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4fit2'
}

//fit 6
function layer4fit6() {
document.getElementById("layer4_0").style.backgroundImage = "none";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_fit6_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_fit6_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 325;
document.getElementById("layer4_1_sat").value = 97;
document.getElementById("layer4_1_bri").value = 106;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 150;
document.getElementById("layer4_2_sat").value = 0;
document.getElementById("layer4_2_bri").value = 300;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4fit6'
}

//fit 12
function layer4fit12() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_fit12_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_fit12_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "none";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 150;
document.getElementById("layer4_1_sat").value = 0;
document.getElementById("layer4_1_bri").value = 300;
color_layer4_1();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "hidden";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4fit12'
}

//fit 5
function layer4fit5() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_fit5_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_fit5_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_fit5_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 215;
document.getElementById("layer4_1_sat").value = 110;
document.getElementById("layer4_1_bri").value = 66;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 185;
document.getElementById("layer4_2_sat").value = 20;
document.getElementById("layer4_2_bri").value = 264;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4fit5'
}

//biker skirt
function layer4biker() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_biker_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_biker_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_biker_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "url(files/4_biker_3.png)";

document.getElementById("layer4_1_hue").value = 0;
document.getElementById("layer4_1_sat").value = 0;
document.getElementById("layer4_1_bri").value = 20;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 150;
document.getElementById("layer4_2_sat").value = 0;
document.getElementById("layer4_2_bri").value = 300;
color_layer4_2();

document.getElementById("layer4_3_hue").value = 150;
document.getElementById("layer4_3_sat").value = 0;
document.getElementById("layer4_3_bri").value = 300;
color_layer4_3();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "visible";

layer4set = 'layer4biker'
}

//our ancestors the humans
function layer4princess() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_princess_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_princess_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "none";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 336;
document.getElementById("layer4_1_sat").value = 27;
document.getElementById("layer4_1_bri").value = 217;
color_layer4_1();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "hidden";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4princess'
}

// REALIGNED default skirt/apron thingy
function layer4defaultalt() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_defaultalt_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_defaultalt_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_defaultalt_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 51;
document.getElementById("layer4_1_sat").value = 95;
document.getElementById("layer4_1_bri").value = 270;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 0;
document.getElementById("layer4_2_sat").value = 100;
document.getElementById("layer4_2_bri").value = 57;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4defaultalt'
}

//fit 11
function layer4fit11() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_fit11_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_fit11_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_fit11_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 232;
document.getElementById("layer4_1_sat").value = 22;
document.getElementById("layer4_1_bri").value = 146;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 232;
document.getElementById("layer4_2_sat").value = 23;
document.getElementById("layer4_2_bri").value = 95;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4fit11'
}

//madame zelza disguise
function layer4flowers() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_flowers_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_flowers_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_flowers_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 45;
document.getElementById("layer4_1_sat").value = 91;
document.getElementById("layer4_1_bri").value = 240;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 168;
document.getElementById("layer4_2_sat").value = 48;
document.getElementById("layer4_2_bri").value = 241;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4flowers'
}

//exercise fit from sweet tooth blues
function layer4exerc() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_exerc_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_exerc_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_exerc_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 345;
document.getElementById("layer4_1_sat").value = 30;
document.getElementById("layer4_1_bri").value = 270;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 63;
document.getElementById("layer4_2_sat").value = 106;
document.getElementById("layer4_2_bri").value = 250;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4exerc'
}

//operation guinea pig
function layer4hippie() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_hippie_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_hippie_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_hippie_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 77;
document.getElementById("layer4_1_sat").value = 18;
document.getElementById("layer4_1_bri").value = 400;
color_layer4_1();                               

document.getElementById("layer4_2_hue").value = 150;
document.getElementById("layer4_2_sat").value = 40;
document.getElementById("layer4_2_bri").value = 20;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4hippie'
}

//7th fit
function layer4fit7() {
document.getElementById("layer4_0").style.backgroundImage = "none";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_fit7_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_fit7_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 195;
document.getElementById("layer4_1_sat").value = 35;
document.getElementById("layer4_1_bri").value = 380;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 35;
document.getElementById("layer4_2_sat").value = 20;
document.getElementById("layer4_2_bri").value = 400;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4fit7'
}

//18th fit
function layer4fit18() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_fit18_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_fit18_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_fit18_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "url(files/4_fit18_3.png)";

document.getElementById("layer4_1_hue").value = 45;
document.getElementById("layer4_1_sat").value = 80;
document.getElementById("layer4_1_bri").value = 95;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 55;
document.getElementById("layer4_2_sat").value = 95;
document.getElementById("layer4_2_bri").value = 280;
color_layer4_2();

document.getElementById("layer4_3_hue").value = 0;
document.getElementById("layer4_3_sat").value = 60;
document.getElementById("layer4_3_bri").value = 125;
color_layer4_3();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "visible";

layer4set = 'layer4fit18'
}

//which witch is which
function layer4garden() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_garden_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_garden_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "none";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 175;
document.getElementById("layer4_1_sat").value = 85;
document.getElementById("layer4_1_bri").value = 75;
color_layer4_1();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "hidden";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4garden'
}

//busy bees
function layer4cowb() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_cowb_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_cowb_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "none";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 210;
document.getElementById("layer4_1_sat").value = 55;
document.getElementById("layer4_1_bri").value = 140;
color_layer4_1();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "hidden";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4cowb'
}

//also which witch is which & others
function layer4womanidk() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_womanidk_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_womanidk_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "url(files/4_womanidk_2.png)";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 325;
document.getElementById("layer4_1_sat").value = 75;
document.getElementById("layer4_1_bri").value = 75;
color_layer4_1();

document.getElementById("layer4_2_hue").value = 54;
document.getElementById("layer4_2_sat").value = 110;
document.getElementById("layer4_2_bri").value = 165;
color_layer4_2();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "visible";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4womanidk'
}

//golf fit from rip van etno
function layer4golf() {
document.getElementById("layer4_0").style.backgroundImage = "url(files/4_golf_0.png)";
document.getElementById("layer4_1").style.backgroundImage = "url(files/4_golf_1.png)";
document.getElementById("layer4_2").style.backgroundImage = "none";
document.getElementById("layer4_3").style.backgroundImage = "none";

document.getElementById("layer4_1_hue").value = 66;
document.getElementById("layer4_1_sat").value = 57;
document.getElementById("layer4_1_bri").value = 225;
color_layer4_1();

document.getElementById("layer4_1_used").style.visibility = "visible";
document.getElementById("layer4_2_used").style.visibility = "hidden";
document.getElementById("layer4_3_used").style.visibility = "hidden";

layer4set = 'layer4golf'
}

//layer 4 (pants)  -------------------------------------------------------------------
// ===================================================================================
//layer 5 (shoes)  -------------------------------------------------------------------

// empty
function layer5remove() {
document.getElementById("layer5_0").style.backgroundImage = "none";
document.getElementById("layer5_1").style.backgroundImage = "none";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_used").style.visibility = "hidden";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5remove'
}

//fit 2
function layer5fit2() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_fit2_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit2_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "url(files/5_fit2_2.png)";
document.getElementById("layer5_3").style.backgroundImage = "url(files/5_fit2_3.png)";

document.getElementById("layer5_1_hue").value = 67;
document.getElementById("layer5_1_sat").value = 64;
document.getElementById("layer5_1_bri").value = 257;
color_layer5_1();

document.getElementById("layer5_2_hue").value = 50;
document.getElementById("layer5_2_sat").value = 25;
document.getElementById("layer5_2_bri").value = 277;
color_layer5_2();

document.getElementById("layer5_3_hue").value = 150;
document.getElementById("layer5_3_sat").value = 0;
document.getElementById("layer5_3_bri").value = 300;
color_layer5_3();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "visible";
document.getElementById("layer5_3_used").style.visibility = "visible";

layer5set = 'layer5fit2'
}

//fit 6
function layer5fit6() {
document.getElementById("layer5_0").style.backgroundImage = "none";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit6_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 325;
document.getElementById("layer5_1_sat").value = 97;
document.getElementById("layer5_1_bri").value = 106;
color_layer5_1();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5fit6'
}

//fit 12
function layer5fit12() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_fit12_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit12_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "url(files/5_fit12_2.png)";
document.getElementById("layer5_3").style.backgroundImage = "url(files/5_fit12_3.png)";

document.getElementById("layer5_1_hue").value = 58;
document.getElementById("layer5_1_sat").value = 60;
document.getElementById("layer5_1_bri").value = 210;
color_layer5_1();

document.getElementById("layer5_2_hue").value = 58;
document.getElementById("layer5_2_sat").value = 60;
document.getElementById("layer5_2_bri").value = 120;
color_layer5_2();

document.getElementById("layer5_3_hue").value = 0;
document.getElementById("layer5_3_sat").value = 100;
document.getElementById("layer5_3_bri").value = 100;
color_layer5_3();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "visible";
document.getElementById("layer5_3_used").style.visibility = "visible";

layer5set = 'layer5fit12'
}

//fit 12 alt
function layer5fit12alt() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_fit12_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit12_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "url(files/5_fit12_2.png)";
document.getElementById("layer5_3").style.backgroundImage = "none"; //same as above but with the last color layer (socks) removed

document.getElementById("layer5_1_hue").value = 58;
document.getElementById("layer5_1_sat").value = 60;
document.getElementById("layer5_1_bri").value = 210;
color_layer5_1();

document.getElementById("layer5_2_hue").value = 58;
document.getElementById("layer5_2_sat").value = 60;
document.getElementById("layer5_2_bri").value = 120;
color_layer5_2();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "visible";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5fit12alt'
}

//fit 5
function layer5fit5() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_fit5_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit5_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 62;
document.getElementById("layer5_1_sat").value = 39;
document.getElementById("layer5_1_bri").value = 290;
color_layer5_1();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5fit5'
}

//fit 11
function layer5fit11() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_fit11_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit11_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 44;
document.getElementById("layer5_1_sat").value = 80;
document.getElementById("layer5_1_bri").value = 115;
color_layer5_1();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5fit11'
}

//operation guinea pig
function layer5hippie() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_hippie_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_hippie_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "url(files/5_hippie_2.png)";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 77;
document.getElementById("layer5_1_sat").value = 18;
document.getElementById("layer5_1_bri").value = 400;
color_layer5_1();                               

document.getElementById("layer5_2_hue").value = 150;
document.getElementById("layer5_2_sat").value = 40;
document.getElementById("layer5_2_bri").value = 20;
color_layer5_2();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "visible";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5hippie'
}

//7th fit
function layer5fit7() {
document.getElementById("layer5_0").style.backgroundImage = "none";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit7_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 35;
document.getElementById("layer5_1_sat").value = 20;
document.getElementById("layer5_1_bri").value = 400;
color_layer5_1();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5fit7'
}

//18th fit
function layer5fit18() {
document.getElementById("layer5_0").style.backgroundImage = "none";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_fit18_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 150;
document.getElementById("layer5_1_sat").value = 0;
document.getElementById("layer5_1_bri").value = 300;
color_layer5_1();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5fit18'
}

//which witch is which
function layer5garden() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_garden_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_garden_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 55;
document.getElementById("layer5_1_sat").value = 20;
document.getElementById("layer5_1_bri").value = 145;
color_layer5_1();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5garden'
}

//busy bees
function layer5cowb() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_cowb_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_cowb_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "url(files/5_cowb_2.png)";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 0;
document.getElementById("layer5_1_sat").value = 100;
document.getElementById("layer5_1_bri").value = 100;
color_layer5_1();

document.getElementById("layer5_2_hue").value = 65;
document.getElementById("layer5_2_sat").value = 55;
document.getElementById("layer5_2_bri").value = 355;
color_layer5_2();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "visible";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5cowb'
}

//golf fit from rip van etno
function layer5golf() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_golf_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_golf_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "url(files/5_golf_2.png)";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 150;
document.getElementById("layer5_1_sat").value = 0;
document.getElementById("layer5_1_bri").value = 300;
color_layer5_1();

document.getElementById("layer5_2_hue").value = 0;
document.getElementById("layer5_2_sat").value = 0;
document.getElementById("layer5_2_bri").value = 0;
color_layer5_2();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "visible";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5golf'
}

//you cant go home
function layer5swirly() {
document.getElementById("layer5_0").style.backgroundImage = "url(files/5_swirly_0.png)";
document.getElementById("layer5_1").style.backgroundImage = "url(files/5_swirly_1.png)";
document.getElementById("layer5_2").style.backgroundImage = "none";
document.getElementById("layer5_3").style.backgroundImage = "none";

document.getElementById("layer5_1_hue").value = 335;
document.getElementById("layer5_1_sat").value = 70;
document.getElementById("layer5_1_bri").value = 55;
color_layer5_1();

document.getElementById("layer5_1_used").style.visibility = "visible";
document.getElementById("layer5_2_used").style.visibility = "hidden";
document.getElementById("layer5_3_used").style.visibility = "hidden";

layer5set = 'layer5swirly'
}

//layer 5 (shoes)  -------------------------------------------------------------------
// ===================================================================================
//for copying      -------------------------------------------------------------------

/*

common white color values ok
150;
0;
300;

i guess i dont need these anymore now that i have my python script though

1 color

function layer3asdasd() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_asdasd_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_asdasd_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "none";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 69;
document.getElementById("layer3_1_sat").value = 300;
document.getElementById("layer3_1_bri").value = 300;
color_layer3_1();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "hidden";
document.getElementById("layer3_3_used").style.visibility = "hidden";
}

2 colors

function layer3asdasd() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_asdasd_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_asdasd_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_asdasd_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "none";

document.getElementById("layer3_1_hue").value = 69;
document.getElementById("layer3_1_sat").value = 300;
document.getElementById("layer3_1_bri").value = 300;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 69;
document.getElementById("layer3_2_sat").value = 300;
document.getElementById("layer3_2_bri").value = 300;
color_layer3_2();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "hidden";
}

3 colors

function layer3asdasd() {
document.getElementById("layer3_0").style.backgroundImage = "url(files/3_asdasd_0.png)";
document.getElementById("layer3_1").style.backgroundImage = "url(files/3_asdasd_1.png)";
document.getElementById("layer3_2").style.backgroundImage = "url(files/3_asdasd_2.png)";
document.getElementById("layer3_3").style.backgroundImage = "url(files/3_asdasd_3.png)";

document.getElementById("layer3_1_hue").value = 69;
document.getElementById("layer3_1_sat").value = 300;
document.getElementById("layer3_1_bri").value = 300;
color_layer3_1();

document.getElementById("layer3_2_hue").value = 69;
document.getElementById("layer3_2_sat").value = 300;
document.getElementById("layer3_2_bri").value = 300;
color_layer3_2();

document.getElementById("layer3_3_hue").value = 69;
document.getElementById("layer3_3_sat").value = 300;
document.getElementById("layer3_3_bri").value = 300;
color_layer3_3();

document.getElementById("layer3_1_used").style.visibility = "visible";
document.getElementById("layer3_2_used").style.visibility = "visible";
document.getElementById("layer3_3_used").style.visibility = "visible";
}

*/