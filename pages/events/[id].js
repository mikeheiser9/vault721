import { useRouter } from 'next/router'

const Events = (props) => {
//   const router = useRouter()
//   const {  } = router.query

  return (
      <div className={'vOne-events-cont'}>
        <div className={'vOne-events-top-banner'}>

        </div>
        <div className={'vOne-events-info-cont'}>
            <div>
                <h1>{props.eventDummy.event_name}</h1>
            </div>
            <div>
                <h4>// About the event</h4>
            </div>
            <div>
                <img src={'../imgs/vone-hompage-assets/jimmy.png'} alt={'profile'} />
            </div>
            <div>
                <p>{props.eventDummy.event_description}</p>
            </div>
        </div>

      </div>
  ) 
}

export default Events

// export async function getServerSideProps(props) {
//   // Fetch data from external API
// //   const res = await fetch(`https://.../data`)
// //   const data = await res.json()

//   // Pass data to the page via props
//   return { props: { props.eventDummy } }
// }