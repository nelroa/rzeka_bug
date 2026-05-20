var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_bug_vmap_1 = new ol.format.GeoJSON();
var features_bug_vmap_1 = format_bug_vmap_1.readFeatures(json_bug_vmap_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bug_vmap_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bug_vmap_1.addFeatures(features_bug_vmap_1);
var lyr_bug_vmap_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bug_vmap_1, 
                style: style_bug_vmap_1,
                popuplayertitle: 'bug_vmap',
                interactive: true,
                title: '<img src="styles/legend/bug_vmap_1.png" /> bug_vmap'
            });
var format_bug_40_2 = new ol.format.GeoJSON();
var features_bug_40_2 = format_bug_40_2.readFeatures(json_bug_40_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bug_40_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bug_40_2.addFeatures(features_bug_40_2);
var lyr_bug_40_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bug_40_2, 
                style: style_bug_40_2,
                popuplayertitle: 'bug_40',
                interactive: true,
                title: '<img src="styles/legend/bug_40_2.png" /> bug_40'
            });
var format_hexagons_vmap_sentinel2_3 = new ol.format.GeoJSON();
var features_hexagons_vmap_sentinel2_3 = format_hexagons_vmap_sentinel2_3.readFeatures(json_hexagons_vmap_sentinel2_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hexagons_vmap_sentinel2_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hexagons_vmap_sentinel2_3.addFeatures(features_hexagons_vmap_sentinel2_3);
var lyr_hexagons_vmap_sentinel2_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hexagons_vmap_sentinel2_3, 
                style: style_hexagons_vmap_sentinel2_3,
                popuplayertitle: 'hexagons_vmap_sentinel2',
                interactive: true,
    title: 'hexagons_vmap_sentinel2<br />\
    <img src="styles/legend/hexagons_vmap_sentinel2_3_0.png" /> -58 - -27<br />\
    <img src="styles/legend/hexagons_vmap_sentinel2_3_1.png" /> -27 - 5<br />\
    <img src="styles/legend/hexagons_vmap_sentinel2_3_2.png" /> 5 - 36<br />\
    <img src="styles/legend/hexagons_vmap_sentinel2_3_3.png" /> 36 - 68<br />\
    <img src="styles/legend/hexagons_vmap_sentinel2_3_4.png" /> 68 - 99<br />' });
var format_hexagons_40_vmap_4 = new ol.format.GeoJSON();
var features_hexagons_40_vmap_4 = format_hexagons_40_vmap_4.readFeatures(json_hexagons_40_vmap_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hexagons_40_vmap_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hexagons_40_vmap_4.addFeatures(features_hexagons_40_vmap_4);
var lyr_hexagons_40_vmap_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hexagons_40_vmap_4, 
                style: style_hexagons_40_vmap_4,
                popuplayertitle: 'hexagons_40_vmap',
                interactive: true,
    title: 'hexagons_40_vmap<br />\
    <img src="styles/legend/hexagons_40_vmap_4_0.png" /> -83 - -46<br />\
    <img src="styles/legend/hexagons_40_vmap_4_1.png" /> -46 - -10<br />\
    <img src="styles/legend/hexagons_40_vmap_4_2.png" /> -10 - 27<br />\
    <img src="styles/legend/hexagons_40_vmap_4_3.png" /> 27 - 63<br />\
    <img src="styles/legend/hexagons_40_vmap_4_4.png" /> 63 - 100<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_bug_vmap_1.setVisible(true);lyr_bug_40_2.setVisible(true);lyr_hexagons_vmap_sentinel2_3.setVisible(true);lyr_hexagons_40_vmap_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_bug_vmap_1,lyr_bug_40_2,lyr_hexagons_vmap_sentinel2_3,lyr_hexagons_40_vmap_4];
lyr_bug_vmap_1.set('fieldAliases', {'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_bug_40_2.set('fieldAliases', {'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'wzk': 'wzk', });
lyr_hexagons_vmap_sentinel2_3.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'diff_40_v': 'diff_40_v', 'diff_v_s2': 'diff_v_s2', });
lyr_hexagons_40_vmap_4.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'diff_40_v': 'diff_40_v', 'diff_v_s2': 'diff_v_s2', });
lyr_bug_vmap_1.set('fieldImages', {'DLUG_BRZEG': '', 'DLUGOSC': '', 'DOKLADNOSC': '', 'DOSTEPNOSC': '', 'GLEBOKOSC': '', 'ISTNIENIE': '', 'KAT_HYDRO': '', 'KAT_PLYWU': '', 'KAT_POJEMN': '', 'KAT_POLOZ': '', 'KAT_WODY': '', 'NAJW_WYS': '', 'NAZWA': '', 'OBIEKT': '', 'OPR_UPUST': '', 'OPR_ZBURZ': '', 'POCH_HYDRO': '', 'PRED_PRZEP': '', 'SREDNIA_GL': '', 'STAT_EKSPL': '', 'SZEROKOSC': '', 'TAJNOSC': '', 'TYP_AKWED': '', 'TYP_WYBRZ': '', 'ZN_ORIENT': '', 'POWIERZCHN': '', 'ID': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_bug_40_2.set('fieldImages', {'Id': '', 'Shape_Leng': '', 'Shape_Area': '', 'wzk': '', });
lyr_hexagons_vmap_sentinel2_3.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'TextEdit', 'PERCENTAGE': 'TextEdit', 'PERCENTA_1': 'TextEdit', 'PERCENTA_2': 'TextEdit', 'diff_40_v': 'Range', 'diff_v_s2': 'Range', });
lyr_hexagons_40_vmap_4.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'TextEdit', 'PERCENTAGE': 'TextEdit', 'PERCENTA_1': 'TextEdit', 'PERCENTA_2': 'TextEdit', 'diff_40_v': 'Range', 'diff_v_s2': 'Range', });
lyr_bug_vmap_1.set('fieldLabels', {'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_bug_40_2.set('fieldLabels', {'Id': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'wzk': 'no label', });
lyr_hexagons_vmap_sentinel2_3.set('fieldLabels', {'Id': 'no label', 'GRID_ID': 'no label', 'PERCENTAGE': 'no label', 'PERCENTA_1': 'no label', 'PERCENTA_2': 'no label', 'diff_40_v': 'no label', 'diff_v_s2': 'no label', });
lyr_hexagons_40_vmap_4.set('fieldLabels', {'Id': 'no label', 'GRID_ID': 'no label', 'PERCENTAGE': 'no label', 'PERCENTA_1': 'no label', 'PERCENTA_2': 'no label', 'diff_40_v': 'no label', 'diff_v_s2': 'no label', });
lyr_hexagons_40_vmap_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});