#!/bin/bash

tsc --declaration
cp ./package.json ./dist
cp ./README.md ./dist
cp ./LICENSE ./dist

echo "Done"
