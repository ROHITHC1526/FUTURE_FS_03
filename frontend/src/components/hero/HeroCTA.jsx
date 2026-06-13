import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { openBookingModal } from '../../store/uiSlice';
import Button from '../ui/Button';

/**
 * TITAN FITNESS — Hero CTA Buttons
 */
export default function HeroCTA() {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
      <Link to="/membership">
        <Button size="lg">Join Membership</Button>
      </Link>
      <Link to="/success-stories">
        <Button variant="outline" size="lg">
          Start Transformation
        </Button>
      </Link>
      <Button
        variant="ghost"
        size="lg"
        onClick={() => dispatch(openBookingModal())}
      >
        Book Free Consultation
      </Button>
    </div>
  );
}
