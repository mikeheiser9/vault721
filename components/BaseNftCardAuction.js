import { useRouter } from 'next/router';

export default function BaseSoldNftCardAuction(props) {
  const router = useRouter();

  return (
    <div
      className='events-feat-card-cont'
      onClick={() => {
        router.push(`/nft/${props.contractAddress}/${props.tokenId}`);
      }}
    >
      <div className='events-feat-card-top-data'>
        <div className='events-ftl'>
          <span>Winning Bid:</span>
        </div>
        <div className='events-ftr'>
          <span>{props.listPrice}</span>
          <span>
            {props.dollars === null ? '(Not For Sale)' : props.dollars}
          </span>
        </div>
      </div>
      <div className='events-feat-card'>
        {props.extension === 'video/mp4' || props.extension === 'video/mov' ? (
          <div className='events-vid-cont'>
            <video src={props.url} type={'video/mp4'} autoPlay muted loop />
          </div>
        ) : (
          <div className='events-img-cont'>
            <img src={props.url} alt={props.alt} />
          </div>
        )}
        <div className='events-collection-info'>
          <h5>{props.collection}</h5>
        </div>
        <div className='events-collection-floor'>
          <h6>Collection Floor</h6>
          <h6>{props.floor}</h6>
        </div>
      </div>
    </div>
  );
}
