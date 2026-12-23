export const defaultPreset = 'LWSS';

export const presets = [
    {
        name: "LWSS",
        initialState: [
            {x: 0, y: 2},
            {x: 1, y: 2},
            {"x": 2, "y": 2},
            {"x": 3, "y": 2},
            {"x": 3, "y": 1},
            {"x": 3, "y": 0},
            {"x": 2, "y": -1},
            {"x": -1, "y": 1},
            {"x": -1, "y": -1}
        ]
    },
    {
        "name": "HWSS",
        "initialState": [
            {"x": -2, "y": 2},
            {"x": -1, "y": 2},
            {"x": 0, "y": 2},
            {"x": -1, "y": 2},
            {"x": 2, "y": 2},
            {"x": 3, "y": 2},
            {"x": 4, "y": 1},
            {"x": 4, "y": -1},
            {"x": 2, "y": -2},
            {"x": 1, "y": -2},
            {"x": -1, "y": -1},
            {"x": -2, "y": 1},
            {"x": -2, "y": 0}
        ]
    },
    {
        "name": "Planeur",
        "initialState": [
            {"x": 0, "y": 2},
            {"x": 1, "y": 2},
            {"x": 1, "y": 1},
            {"x": 2, "y": 1},
            {"x": 0, "y": 0}
        ]
    }
]