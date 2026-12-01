import {
    PageContainer,
    TitleStyled,
    GalleryContainer,
    ImageStyled,
    DescriptionContainer,
    Text,
    ListItemStyled,
    ListMarkerStyled,
    ListTextStyled,
} from "../ProjectInfo.styles";

import {
    BlockHeader,
    StyledLink,
} from "../../../components/Articles/Articles.styles";

import Footer from "../../../containers/Footer/Footer";
import Navbar from "../../../components/navbar/navbar";

import ldspImg1 from "../../../assets/ProjectsAssets/LDSP/demos.png";
import ldspImg2 from "../../../assets/ProjectsAssets/LDSP/demos2.png";
import ldspImg3 from "../../../assets/ProjectsAssets/LDSP/gameplayprefabs.png";
import ldspImg4 from "../../../assets/ProjectsAssets/LDSP/meshes.png";

import combat1 from "../../../assets/ProjectsAssets/LDSP/Combat/combat1.png";
import combat2 from "../../../assets/ProjectsAssets/LDSP/Combat/combat2.png";
import combat3 from "../../../assets/ProjectsAssets/LDSP/Combat/combat3.png";
import combat4 from "../../../assets/ProjectsAssets/LDSP/Combat/combat4.png";
import combat5 from "../../../assets/ProjectsAssets/LDSP/Combat/combat5.png";

import exploration1 from "../../../assets/ProjectsAssets/LDSP/Exploration/exploration1.png";
import exploration2 from "../../../assets/ProjectsAssets/LDSP/Exploration/exploration2.png";
import exploration3 from "../../../assets/ProjectsAssets/LDSP/Exploration/exploration3.png";
import exploration4 from "../../../assets/ProjectsAssets/LDSP/Exploration/exploration4.png";
import exploration5 from "../../../assets/ProjectsAssets/LDSP/Exploration/exploration5.png";

import platformer1 from "../../../assets/ProjectsAssets/LDSP/Platformer/platformer1.png";
import platformer2 from "../../../assets/ProjectsAssets/LDSP/Platformer/platformer2.png";
import platformer3 from "../../../assets/ProjectsAssets/LDSP/Platformer/platformer3.png";
import platformer4 from "../../../assets/ProjectsAssets/LDSP/Platformer/platformer4.png";
import platformer5 from "../../../assets/ProjectsAssets/LDSP/Platformer/platformer5.png";

import metrics1 from "../../../assets/ProjectsAssets/LDSP/Metrics/metrics1.png";
import metrics2 from "../../../assets/ProjectsAssets/LDSP/Metrics/metrics2.png";
import metrics3 from "../../../assets/ProjectsAssets/LDSP/Metrics/metrics3.png";
import metrics4 from "../../../assets/ProjectsAssets/LDSP/Metrics/metrics4.png";
import metrics5 from "../../../assets/ProjectsAssets/LDSP/Metrics/metrics5.png";

function LDSPPage() {
    const projectImages = [ldspImg1, ldspImg2, ldspImg3, ldspImg4];
    const combatImages = [combat1, combat2, combat3, combat4, combat5];
    const explorationImages = [
        exploration1,
        exploration2,
        exploration3,
        exploration4,
        exploration5,
    ];
    const platformerImages = [
        platformer1,
        platformer2,
        platformer3,
        platformer4,
        platformer5,
    ];
    const metricsImages = [metrics1, metrics2, metrics3, metrics4, metrics5];

    return (
        <>
            <Navbar />
            <PageContainer>
                <TitleStyled variant="h3" color="text.primary">
                    Level Design Starter Pack
                </TitleStyled>

                <GalleryContainer>
                    {projectImages.map((src) => (
                        <ImageStyled
                            key={src}
                            src={src}
                            alt={`Project Image ${src}`}
                        />
                    ))}
                </GalleryContainer>

                <DescriptionContainer>
                    <Text>
                        Level Design Starter Pack is a tool for teams and
                        designers, in particular, to quickly prototype and
                        iterate on level designs. It&apos;s available on the{" "}
                        <StyledLink
                            href="https://docs.google.com/presentation/d/1lGO705Vwt0o5hFm6-pW-gwQ08ubIJsj0yYtzQxiKzAU/edit?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Unity Asset Store
                        </StyledLink>{" "}
                        , and here we’ll focus on its main highlights and my
                        work on it.
                    </Text>
                    <br />
                    <BlockHeader>Metrics and Prefabs setup</BlockHeader>
                    <GalleryContainer>
                        {metricsImages.map((src) => (
                            <ImageStyled
                                key={src}
                                src={src}
                                alt={`Combat Image ${src}`}
                            />
                        ))}
                    </GalleryContainer>

                    <ListItemStyled>
                        <ListMarkerStyled />
                        <ListTextStyled>
                            <Text>Metrics</Text>
                        </ListTextStyled>
                    </ListItemStyled>
                    <Text>
                        I created a set of metrics that can be used to quickly
                        block out levels and test gameplay ideas. These metrics
                        are based on the dimensions and proportions of
                        real-world objects, such as doors, windows, and
                        furniture, to ensure that the levels feel realistic and
                        believable.
                    </Text>

                    <ListItemStyled>
                        <ListMarkerStyled />
                        <ListTextStyled>
                            <Text>Gameplay Prefabs</Text>
                        </ListTextStyled>
                    </ListItemStyled>
                    <Text>
                        All of the prefabs are designed to be modular and
                        customizable, allowing designers to easily create unique
                        levels that fit their specific needs. It&apos;s working
                        out of the box, so you can just drag and drop the
                        prefabs into your scene from the project folder and
                        start prototype your level right away.
                    </Text>
                    <Text>
                        The project contains a variety of door prefabs, moving
                        platforms, stealth grass, ladders, enemy AI,
                        collectibles, chests and different teleport setups. All
                        of these, firt of all, were has to be designed, so I
                        took care of it and then I balanced all of these prefabs
                        in the most comfortable way for designing levels.
                    </Text>

                    <BlockHeader>Combat Scene Blockout</BlockHeader>
                    <GalleryContainer>
                        {combatImages.map((src) => (
                            <ImageStyled
                                key={src}
                                src={src}
                                alt={`Combat Image ${src}`}
                            />
                        ))}
                    </GalleryContainer>

                    <Text>
                        Combat scene shows the potential of creating combat and
                        stealth spaces with the enemies. I designed here a 3
                        sections that flow into each other with gradually
                        increasing challenge.
                    </Text>

                    <ListItemStyled>
                        <ListMarkerStyled />
                        <ListTextStyled>
                            <Text>
                                On the first arena, Player encouters 2 enemies,
                                one is placed on the higher platform, and the
                                other one is patrolling the lower area. The
                                player can use cars as a cover to avoid being
                                detected by the patrolling enemy.
                            </Text>
                        </ListTextStyled>
                    </ListItemStyled>

                    <ListItemStyled>
                        <ListMarkerStyled />
                        <ListTextStyled>
                            <Text>
                                On the second arena, Player already has to deal
                                with more enemies, and the arena is more open. I
                                introduce the stealth grass here, so the player
                                can use it to hide from enemies and plan their
                                next move.
                            </Text>
                        </ListTextStyled>
                    </ListItemStyled>

                    <ListItemStyled>
                        <ListMarkerStyled />
                        <ListTextStyled>
                            <Text>
                                The last arena is the most open, with different
                                alternative routes leading the one clear exit at
                                the end of the street. Player can enter
                                different buildings, where he also has to stay
                                patient and use stealth to avoid encounters. The
                                arena has different enemy setups their patrol
                                routes and also a lot of previously introduced
                                grass spots.
                            </Text>
                        </ListTextStyled>
                    </ListItemStyled>

                    <BlockHeader>Exploration Level Blockout</BlockHeader>
                    <GalleryContainer>
                        {explorationImages.map((src) => (
                            <ImageStyled
                                key={src}
                                src={src}
                                alt={`Exploration Image ${src}`}
                            />
                        ))}
                    </GalleryContainer>
                    <Text>
                        The main goal of this level is to create an environment
                        that encourages exploration and discovery. Starting in
                        the one of the rooms of the student dormitory, Player
                        has linear gameplay with revealing his final
                        destination. Then Player has to find a way out of the
                        dormitory, moving the obstacles, finding enters to the
                        locations with key and also explore the area for
                        collectibles.
                    </Text>
                    <Text>
                        After exiting the dormitory, Player enters the street
                        area, where he can keep exploring or go to the next
                        building where final objective is located.
                    </Text>
                    <Text>
                        In the end Player can unlock previously locked doors to
                        have a shortcut between the buildings as a metroidvania
                        style level design. And the final puzzle for Player is
                        to find the code to the safe, which contains the final
                        collectible of the level. The level is designed to be
                        non-linear, allowing players to explore and discover new
                        areas at their own pace.
                    </Text>

                    <BlockHeader>Platform Gameplay Blockout</BlockHeader>
                    <GalleryContainer>
                        {platformerImages.map((src) => (
                            <ImageStyled
                                key={src}
                                src={src}
                                alt={`Platformer Image ${src}`}
                            />
                        ))}
                    </GalleryContainer>
                    <Text>
                        The level has been built around the platforming
                        mechanics. Level setting is mountains, so Player
                        frequently has to change elevation, using different
                        platforms. First part of the level is dedicated to the
                        platform introduction and custom mantle teleporters.
                    </Text>
                    <Text>
                        Then Player encounters an environmental puzzle, where
                        the next part of the level is on other side, but to
                        climb up later there, Player has to find a box on which
                        he can jump and reach the required height. Player has to
                        figure out firstly, how to get on the opposite side and
                        then how to bring there the movable box to reach the
                        next part of the level.
                    </Text>
                    <Text>
                        At the end, Player has more complex platforming
                        challenges and the final climb to the top of the
                        mountain, where he has the level end.
                    </Text>
                </DescriptionContainer>
            </PageContainer>
            <Footer />
        </>
    );
}

export default LDSPPage;
