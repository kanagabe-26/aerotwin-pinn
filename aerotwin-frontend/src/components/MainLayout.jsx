import Header from './Header'
import ProjectInfo from './ProjectInfo'
import Footer from './Footer'
function MainLayout ({ children}) {
    return (
    <div>
        <header/>
        <ProjectInfo/>
        {children}
        <footer/>
        </div>
        )
}
export default MainLayout