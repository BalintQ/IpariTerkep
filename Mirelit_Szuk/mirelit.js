const Mirelit = {
    szuk_vege: {
        title: 'Szűkfolyosó kezdete',
        image: './kepek/Szuk_vege.JPG',
        points: [
            { name: 'Széles folyosó', x: 50, y: 55, target: '' },
            { name: 'Szűk folyosó', x: 50, y: 70, target: 'szuk_eleje' },
        ]
    },

     szuk_eleje: {
        title: 'Szűk folyosó az I szárny felé',
        image: './kepek/Szuk_eleje.JPG',
        points: [
            { name: 'Szűk folyosó eleje', x: 45, y: 85, target: 'szuk_vege' },
            { name: 'Szűk folyosó', x: 45, y: 55, target: 'szuk_eleje2' }
        ]
    },

    szuk_eleje2:{
        title: 'Szűk folyosó az I szárny felé',
        image: './kepek/Szuk_eleje2.JPG',
        points: [
            { name: 'Szűk folyosó eleje', x: 45, y: 70, target: 'szuk_eleje' },
            { name: 'I szárny elágazás', x: 45, y: 55, target: 'i_elagazas' }
        ]
    },

    i_elagazas:{
        title: 'Szűk folyosó I elágazás',
        image: './kepek/I_elagazas.JPG',
        points: [
            { name: 'I szárny elágazás', x: 25, y: 55, target: 'i_szarny' },
            { name: 'Szűk folyosó vissza', x: 45, y: 75, target: 'szuk_eleje2' },
            { name: 'Szűk folyosó', x: 45, y: 55, target: 'szuk_vege_mirelit' },
        ]
    },

    szuk_vege_mirelit:{
        title: 'Szűk folyosó vége',
        image: './kepek/Szuk_vege_mirelit.JPG',
        points: [
            { name: 'I szárny elágazás', x: 45, y: 70, target: 'i_elagazas' },
            { name: 'H szárny elágazás', x: 45, y: 50, target: 'szuk_vege_h_szarny' },
        ]
    },

    szuk_vege_h_szarny:{
        title: 'H elágazás',
        image: './kepek/Szuk_vege_H_szarny.JPG',
        points: [
            { name: 'Szűk folyosó', x: 45, y: 70, target: 'szuk_vege_mirelit' },
            { name: 'Mirelit lépcső', x: 60, y: 45, target: 'mirelit_lepcso' },

        ]
    },

      mirelit_lepcso:{
        title: 'Mirelit lépcső',
        image: './kepek/Mirelit_lepcso.JPG',
        points: [
            { name: 'Szűk folyosó vége', x: 45, y: 70, target: 'szuk_vege_h_szarny' },
            { name: 'Mirelit lépcső', x: 55, y: 35, target: 'mirelit_lepcso2' },
        ]
    },

      mirelit_lepcso2:{
        title: 'Mirelit lépcső',
        image: './kepek/Mirelit_lepcso2.JPG',
        points: [
            { name: 'mirelit_lepcso', x: 45, y: 70, target: 'mirelit_lepcso' },
            { name: 'mirelit_eleje', x: 50, y: 55, target: 'mirelit_eleje' },
        ]
    },

    mirelit_eleje:{
        title: 'Mirelit folyosó eleje',
        image: './kepek/Mirelit_eleje.JPG',
        points: [
            { name: 'Mirelit lépcső', x: 45, y: 70, target: 'mirelit_lepcso2' },
            { name: 'Mirelit folyosó', x: 45, y: 45, target: 'mirelit' },
        ]
    },


       mirelit:{
        title: 'Mirelit folyosó',
        image: './kepek/Mirelit.JPG',
        points: [
            { name: 'Mirelit folyosó eleje', x: 45, y: 70, target: 'mirelit_eleje' },
            { name: 'Mirelit folyosó vége', x: 45, y: 50, target: 'mirelit_vege' },
        ]
    },

       mirelit_vege:{
        title: 'Mirelit folyosó vége',
        image: './kepek/Mirelit_vege.JPG',
        points: [
            { name: 'Mirelit folyosó', x: 35, y: 55, target: 'mirelit' },
        ]
    },
}


let photo = document.getElementById('photo');
let points = document.getElementById('points');

let helyzet = 'start';

const General=(id)=>{
    if (!Mirelit[id]){
        return
    }
    else{
    helyzet = id;
    let helyszin = Mirelit[id];
    photo.src = helyszin.image;
    photo.alt = helyszin.title;
    points.innerHTML = '';

    let i = 1;
    for (const elem of helyszin.points) {
        let point = document.createElement('button');
        point.className = 'point';
        point.name="point"
        point.style.left = elem.x + '%';
        point.style.top = elem.y + '%';
        point.textContent = i;
        point.title = elem.name;

        point.addEventListener('click', () => {
            General(elem.target);
        });

        let label = document.createElement('div');
        label.className = 'label';
        label.style.left = elem.x + '%';
        label.style.top = elem.y + '%';
        label.textContent = elem.name;
        points.append(point, label);

        i++;
    }
}   
}

General('szuk_vege');