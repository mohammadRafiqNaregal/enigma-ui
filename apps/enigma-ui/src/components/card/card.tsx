import InternalDefaultCard from "./DefaultCard";
import InternalImageCard from "./ImageCard";
import InternalSlotCard from "./SlotCard";

type InternalDefaultCardType = typeof InternalDefaultCard;

type CompoundedComponent = InternalDefaultCardType & {
    Default: typeof InternalDefaultCard;
    Image: typeof InternalImageCard;
    Slot: typeof InternalSlotCard;
};

const Card = InternalDefaultCard as CompoundedComponent;

Card.Default = InternalDefaultCard;
Card.Image = InternalImageCard;
Card.Slot = InternalSlotCard;

export default Card;
