import { useEffect, useState } from "react";
import {
  Box,
  CloseButton,
  Dialog,
  HStack,
  IconButton,
  Image,
  Portal,
  Text,
} from "@chakra-ui/react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

type Props = {
  images: string[];
  alt: string;
};

const arrowStyles = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  rounded: "full",
  size: "sm",
  bg: "cottage.paper",
  color: "cottage.brown",
  opacity: 0.9,
  _hover: { opacity: 1, bg: "cottage.paper" },
} as const;

export function ImageCarousel({ images, alt }: Props) {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const count = images.length;

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  // While the large view is open, the left and right arrow keys change photo.
  useEffect(() => {
    if (!isOpen || count < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
      else if (event.key === "ArrowRight") setIndex((i) => (i + 1) % count);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, count]);

  if (count === 0) return null;

  const hasMany = count > 1;
  const photoLabel = `${alt}, photo ${index + 1} of ${count}`;

  return (
    <>
      {/* Card view: click the photo to enlarge it */}
      <Box position="relative">
        <Box
          as="button"
          w="100%"
          display="block"
          cursor="zoom-in"
          aria-label={`View larger: ${photoLabel}`}
          onClick={() => setIsOpen(true)}
        >
          <Image
            src={images[index]}
            alt={photoLabel}
            loading="lazy"
            aspectRatio={4 / 3}
            objectFit="cover"
            w="100%"
          />
        </Box>

        {hasMany && (
          <>
            <IconButton
              aria-label="Previous photo"
              onClick={prev}
              left="2"
              {...arrowStyles}
            >
              <IoIosArrowBack />
            </IconButton>
            <IconButton
              aria-label="Next photo"
              onClick={next}
              right="2"
              {...arrowStyles}
            >
              <IoIosArrowForward />
            </IconButton>

            <HStack
              position="absolute"
              bottom="2"
              left="0"
              right="0"
              justify="center"
              gap="2"
              pointerEvents="none"
            >
              {images.map((_, i) => (
                <Box
                  key={i}
                  as="button"
                  aria-label={`Go to photo ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  pointerEvents="auto"
                  w="2.5"
                  h="2.5"
                  rounded="full"
                  bg={i === index ? "cottage.paper" : "blackAlpha.500"}
                  borderWidth="1px"
                  borderColor="cottage.paper"
                  cursor="pointer"
                />
              ))}
            </HStack>
          </>
        )}
      </Box>

      {/* Large view */}
      <Dialog.Root
        open={isOpen}
        onOpenChange={(event) => setIsOpen(event.open)}
        size="xl"
        placement="center"
        lazyMount
        unmountOnExit
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title fontFamily="heading" fontSize="2xl">
                  {alt}
                </Dialog.Title>
              </Dialog.Header>
              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>

              <Dialog.Body pb="6">
                <Box position="relative">
                  <Image
                    src={images[index]}
                    alt={photoLabel}
                    w="100%"
                    maxH="70vh"
                    objectFit="contain"
                    rounded="xl"
                  />
                  {hasMany && (
                    <>
                      <IconButton
                        aria-label="Previous photo"
                        onClick={prev}
                        left="2"
                        {...arrowStyles}
                      >
                        <IoIosArrowBack />
                      </IconButton>
                      <IconButton
                        aria-label="Next photo"
                        onClick={next}
                        right="2"
                        {...arrowStyles}
                      >
                        <IoIosArrowForward />
                      </IconButton>
                    </>
                  )}
                </Box>
                {hasMany && (
                  <Text
                    mt="3"
                    textAlign="center"
                    color="fg.muted"
                    fontSize="sm"
                  >
                    Photo {index + 1} of {count}
                  </Text>
                )}
              </Dialog.Body>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </>
  );
}
