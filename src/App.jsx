import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import BrowseBooks from './pages/BrowseBooks'
import BookDetails from './pages/BookDetails'
import AddBook from './pages/AddBook'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'


function App() {
const location = useLocation()
const hideNavbar = location.pathname.startsWith('/404')


return (
<>
{!hideNavbar && <Navbar />}
<Routes>
<Route path="/" element={<Home />} />
<Route path="/books" element={<BrowseBooks />} />
<Route path="/books/:category" element={<BrowseBooks />} />
<Route path="/book/:id" element={<BookDetails />} />
<Route path="/add" element={<AddBook />} />
<Route path="*" element={<NotFound />} />
</Routes>
</>
)
}


export default App