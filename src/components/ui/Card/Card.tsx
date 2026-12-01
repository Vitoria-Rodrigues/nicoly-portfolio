import { useState, useCallback } from "react";
import Button from "../Button/Button";
import MapModal from "../MapModal/MapModal";
import classes from "./Card.module.css";

export interface CardProps {
  title: string;
  mapImage?: string;
  message: string;
  enableMapModal?: boolean;
}

const Card = ({
  title,
  mapImage,
  message,
  enableMapModal = true,
}: CardProps) => {
  const [isMapOpen, setIsMapOpen] = useState(false);

  const canOpenMap = Boolean(enableMapModal && mapImage);

  const handleOpenMap = useCallback(() => {
    if (!canOpenMap) return;
    setIsMapOpen(true);
  }, [canOpenMap]);

  const handleCloseMap = useCallback(() => {
    setIsMapOpen(false);
  }, []);

  return (
    <article className={classes.card_container}>
      {mapImage &&
        (canOpenMap ? (
          <button
            type="button"
            className={classes.img_trigger}
            onClick={handleOpenMap}
            aria-label={`Ampliar mapa: ${title}`}
          >
            <img src={mapImage} alt={title} className={classes.card_img} />
          </button>
        ) : (
          <img src={mapImage} alt={title} className={classes.card_img} />
        ))}

      <h2 className={classes.title}>{title}</h2>
      <p className={classes.message}>{message}</p>

      {canOpenMap && (
        <div className={classes.card_actions}>
          <Button title="Visualizar mapa" onClick={handleOpenMap} />
        </div>
      )}

      {isMapOpen && mapImage && (
        <MapModal
          isOpen={isMapOpen}
          imageUrl={mapImage}
          title={title}
          onClose={handleCloseMap}
        />
      )}
    </article>
  );
};

export default Card;
