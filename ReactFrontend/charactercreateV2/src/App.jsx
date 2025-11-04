import Footer from "./components/Footer"
import Header from "./components/Header"
import Main from "./components/Main"

export default function App() {
    return (
        <div>
            <Header></Header>
            <div id="root">

                <main>
                    <Main></Main>
                </main>

            </div>
            <Footer></Footer>
        </div>
    )
}