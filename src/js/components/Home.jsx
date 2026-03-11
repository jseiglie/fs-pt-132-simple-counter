import React from "react";

//include images into your bundle
import SimpleCard from "./SimpleCard";
import CardSection from "./CardSection";
import DynamicCard from "./DynamicCard";
import CardGallery from "./CardGallery";

//create your first component
const Home = () => {

	// LAS TARJETAS van a recibir la informacion por props Y sera mediante un .map



	const age = 25
	const older = 55

	const canDrive = (num) => {
		console.log(num, num, num)
		return num > 17
	}

	console.log(canDrive(age))
	console.log(canDrive(older))


	//destructuracion de un objeto

	const obj = {
		name: 'pepe',
		city: 'Sevilla',
		alive: true,
		age: 22,
		car: 'be-doble-pie',
		capital: 10000
	}
	const obje = {
		name: 'maria',
		city: 'Madrid',
		alive: false,
		age: 20,
		car: 'audi',
		capital: 1000000
	}
	console.log(obj)
	// const name = obj.name
	// const city = obj.city
	// const capital = obj.capital
	const { name, city, capital } = obj;

	const { alive } = obj
	console.log('desestructuramos el objeto ---> ', name, city, capital);
	console.log(obj)


	const takeNameAndCityFromObj = (object) => {
		const { name, city } = object
		return `${name} ${city}`
	}
	//desestructurando el objeto que recibimos como parametro
	// 	const takeNameAndCityFromObj = ({name, city})=>{
	// 	return `${name} ${city}`
	// }

	const generateTitle = ({ full_name, course_name, dni }) => {
		//...
	}
	console.log('**********************************', takeNameAndCityFromObj(obj))
	console.log('**************************************', takeNameAndCityFromObj(obje))


	const galleryData = [
		{
			url: 'https://picsum.photos/id/237/200/300',
			title: 'title 1',
			date: '11/11/11'
		},
		{
			url: 'https://picsum.photos/id/238/200/300',
			title: 'title 2',
			date: '12/11/11'
		},
		{
			url: 'https://picsum.photos/id/234/200/300',
			title: 'title 3',
			date: '13/11/11'
		},
		{
			url: 'https://picsum.photos/id/231/200/300',
			title: 'title 4',
			date: '14/11/11'
		},
		{
			url: 'https://picsum.photos/id/137/200/300',
			title: 'title 5',
			date: '15/11/11'
		},
		{
			url: 'https://picsum.photos/id/267/200/300',
			title: 'title 6',
			date: '16/11/11'
		},
	]



	return (
		<div className="text-center">
			<CardSection />
			<div className="row">
				<DynamicCard
					description="-+-+-+pepe-+-+-"
					text='otra cosa'
					imgUrl='https://picsum.photos/200/300' />
				<DynamicCard description="esto es magia negra" text="abra cadabra" imgUrl='https://picsum.photos/200/300' />
				<DynamicCard text="healing" imgUrl='https://picsum.photos/200/300' />
			</div>

			<div className="row">
				{/* key={i} ---> le dice a react quien es quien, sino... da WARNING!!!! */}

				{
					galleryData.map((el, i) => <div key={i} className="col-sm-12 col-md-6 col-lg-4">
						<CardGallery url={el.url} title={el.title} date={el.date} />
					</div>)
				}

			</div>

		</div>
	);
};

export default Home;