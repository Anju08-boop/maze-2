// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`1000100002020202020202020202020202020202060104010101010101020101010104020601010101020201010202020202010202020202010102010101010101020102020101020101020101010101040201020201010201030202020101010102010202010102010102010202020201010102020101020101020101010102010202020201020201010101010101010102010202010101010202020201010101020102020101020202010101010101020201020201010101010101010301020201040202010102020202020202020201010102020103020101010101010102010101050201010101010101010101010101010502020202020202020202020202020202`, img`
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
. . . . . . . . . 2 . . . . . 2 
. . . . . 2 2 . . 2 2 2 2 2 . 2 
2 2 2 2 . . 2 . . . . . . 2 . 2 
2 . . 2 . . 2 . . . . . . 2 . 2 
2 . . 2 . . 2 2 2 . . . . 2 . 2 
2 . . 2 . . 2 . 2 2 2 2 . . . 2 
2 . . 2 . . 2 . . . . 2 . 2 2 2 
2 . 2 2 . . . . . . . . . 2 . 2 
2 . . . . 2 2 2 2 . . . . 2 . 2 
2 . . 2 2 2 . . . . . . 2 2 . 2 
2 . . . . . . . . . . 2 2 . . 2 
2 . . 2 2 2 2 2 2 2 2 2 . . . 2 
2 . . 2 . . . . . . . 2 . . . . 
2 . . . . . . . . . . . . . . . 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
`, [myTiles.transparency16,sprites.castle.tileGrass2,sprites.builtin.forestTiles0,sprites.dungeon.collectibleBlueCrystal,sprites.dungeon.collectibleRedCrystal,sprites.dungeon.stairWest,sprites.dungeon.stairEast], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
