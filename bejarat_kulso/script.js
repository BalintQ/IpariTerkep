
const Kulso = {
    fobejarat:{
        title: 'Főbejárat',
        image: '../pictures/large/corridor/I_szarny/x.JPG',
        points: [
            { name: '', x: 48, y: 50, target: '' },
            { name: '', x: 50, y: 80, target: '' },
        ]
    },

    i_szarny_bejarat:{
        title: 'I szárny bejárat',
        image: '../pictures/large/corridor/I_szarny/x.JPG',
        points: [
            { name: '', x: 48, y: 50, target: '' },
            { name: '', x: 50, y: 80, target: '' },
        ]
    },
    l_szarny_bejarat:{
        title: 'Labor szárny bejárat',
        image: '../pictures/large/corridor/Bejarat_Kulso/_MG_0028.JPG',
        points: [
            { name: 'Bemegy L-be', x: 49, y: 53, target: '' },
            { name: 'Széles folyosó bejárata fele', x: 70, y: 80, target: 'szeles_folyoso_bejarat' },

        ]
    },
    labor_folyoso_bejarat:{
        title: 'Labor folyosó bejárat',
        image: '../pictures/large/corridor/Labor/x.JPG',
        points: [
            { name: '', x: 48, y: 50, target: '' },
            { name: '', x: 50, y: 80, target: '' },
        ]
    },
        h_szarny_bejarat:{
        title: 'H szárny bejárat',
        image: '../pictures/large/corridor/Bejarat_Kulso/_MG_0019.JPG',
        points: [
            { name: 'Bemegy H', x: 48, y: 45, target: '' },
            { name: 'Tanári parkoló fele', x: 50, y: 80, target: '' },
        ]
    },
        szeles_folyoso_bejarat:{
        title: 'Széles folyosó bejárat',
        image: '../pictures/large/corridor/Bejarat_Kulso/_MG_0027.JPG',
        points: [
            { name: 'Bemegy Széles folyosóra', x: 49, y: 53, target: '' },
            { name: 'L-szárny felé', x: 40, y: 80, target: 'l_szarny_bejarat' },
        ]
    },
        gepesz_folyoso_bejarat:{
        title: 'Gépész folyosó bejárat',
        image: '../pictures/large/corridor/Labor/x.JPG',
        points: [
            { name: '', x: 50, y: 50, target: '' },
            { name: '', x: 50, y: 50, target: '' },
        ]
    },
}


let photo = document.getElementById('photo');
let points = document.getElementById('points');

let helyzet = 'l_szarny_bejarat';

const General=(id)=>{
    if (!Kulso[id]){
        return
    }
    else{
    helyzet = id;
    let helyszin = Kulso[id];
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

General('l_szarny_bejarat');