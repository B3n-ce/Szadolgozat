import Footer from "./components/Footer"
import Header from "./components/Header"
import MainEdit from "./components/MainEdit"

export default function AppEdit() {
    return (
        <div className="app">
            <Header />
            <main>
                <MainEdit />
            </main>
            <Footer />
        </div>
    );
}