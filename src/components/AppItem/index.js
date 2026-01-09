// Write your code here
import './index.css'

const AppItem = props => {
  const {info} = props
  const {imageUrl, appName} = info
  return (
    <li className = "apps">
      
        <img className="imgg" src={imageUrl} alt={appName} />
        <p>{appName}</p>
      
    </li>
  )
}
export default AppItem
