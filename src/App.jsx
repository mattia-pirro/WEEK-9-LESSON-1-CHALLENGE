import Button from './components/Button'
import Image from './components/Image'
import reactLogo from './assets/reactLogo.png'
import webDev from './assets/webDev.png'
import './App.css'

const App = () => {
	return (
		<>
			<div className="app">
				<Button testo="Sono un button" />
				<Image immagine={reactLogo} descrizione="Logo di React" />
				<Image immagine={webDev} descrizione="Sviluppatore al computer" />
				<Button testo="Sono un nuovo button, sto altrove" />
			</div>
		</>
	)
}

export default App