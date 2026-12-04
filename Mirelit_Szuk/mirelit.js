const Mirelit = {
    szuk_vege: {
        title: 'Szűkfolyosó kezdete',
        image: './kepek/Szuk_vege.JPG',
        points: [
            { name: 'szuk_vege', x: 50, y: 55, target: 'szuk_eleje' },
        ]
    },

     szuk_eleje: {
        title: 'Szűk folyosó az I szárny felé',
        image: './kepek/Szuk_eleje.JPG',
        points: [
            { name: 'szuk_vege', x: 50, y: 55, target: 'szuk_vege' },
            { name: 'szuk_eleje2', x: 50, y: 70, target: 'szuk_eleje2' }
        ]
    },

    szuk_eleje2:{
        title: 'Szűk folyosó az I szárny felé',
        image: './kepek/Szuk_eleje2.JPG',
        points: [
            { name: 'i_elagazas', x: 30, y: 50, target: 'i_elagazas' },
            { name: 'szuk_eleje', x: 40, y: 50, target: 'szuk_eleje' },
        ]
    },

    i_elagazas:{
        title: 'Szűk folyosó I elágazás',
        image: './kepek/I_elagazas.JPG',
        points: [
            { name: 'i_szarny', x: 30, y: 50, target: 'i_szarny' },
            { name: 'szuk_eleje2', x: 40, y: 50, target: 'szuk_eleje2' },
            { name: 'szuk_vege_mirelit', x: 45, y: 50, target: 'szuk_vege_mirelit' },
        ]
    },

    szuk_vege_mirelit:{
        title: 'Szűk folyosó vége',
        image: './kepek/Szuk_vege_mirelit.JPG',
        points: [
            { name: 'Belsőudvar', x: 30, y: 50, target: 'i_elagazas' },
            { name: 'Vissza', x: 40, y: 50, target: '' },
        ]
    },

    szuk_vege_h_szarny:{
        title: 'H elágazás',
        image: './kepek/Szuk_vege_H_szarny.JPG',
        points: [
            { name: 'szuk_vege_mirelit', x: 60, y: 45, target: 'szuk_vege_mirelit' },
            { name: 'mirelit_lepcso', x: 33, y: 60, target: 'mirelit_lepcso' },

        ]
    },

      mirelit_lepcso:{
        title: 'Mirelit lépcső',
        image: '/kepek/Mirelit_lepcso.JPG',
        points: [
            { name: 'Termek', x: 22, y: 55, target: 'I204' },
            { name: 'Tanari', x: 25, y: 60, target: 'tanari' },
        ]
    },

      mirelit_lepcso2:{
        title: 'Mirelit lépcső',
        image: './kepek/Mirelit_lepcso2.JPG',
        points: [
            { name: 'mirelit_eleje', x: 22, y: 55, target: 'mirelit_eleje' },
            { name: 'mirelit_lepcso', x: 50, y: 55, target: 'mirelit_lepcso' },
            { name: 'mirelitwc', x: 22, y: 55, target: 'mirelitwc' },
        ]
    },

    mirelit_eleje:{
        title: 'Mirelit folyosó eleje',
        image: './kepek/Mirelit_eleje.JPG',
        points: [
            { name: 'I204', x: 35, y: 55, target: 'I204' },
            { name: 'További termek', x: 53, y: 60.5, target: 'I203' },
            { name: 'Vissza a lépcső tetejére!', x: 50, y: 70, target: 'secondfloor2' }

        ]
    },


       mirelit:{
        title: 'Mirelit',
        image: './kepek/Mirelit.JPG',
        points: [
            { name: 'mirelit_eleje', x: 35, y: 55, target: 'mirelit_eleje' },
            { name: 'mirelit_vege', x: 35, y: 55, target: 'mirelit_vege' },
        ]
    },

       mirelit_vege:{
        title: 'Mirelit folyosó vége',
        image: './kepek/Mirelit_vege.JPG',
        points: [
            { name: 'mirelit', x: 35, y: 55, target: 'mirelit' },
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

General('start');