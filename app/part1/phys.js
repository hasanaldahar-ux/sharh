// watermark (logo + rights), never blocks interaction
(function(){if(window.DAHR_WM)return;const L='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAmBUlEQVR42u19e3hcZbX3b613z+TSJE1aekk6syczTSmGtiC1XEQIiEKpiCK0h5uIIKBHFP3gcOQolnq/HDl8h6OggsJRPNIKcuQDpIJQUC5iAbmUtuTSuSRtKW2TNM1lZr9rfX/sPe00Te8pTcus59nPM8nM7Nn7Xb91X+/aQJGKVKQiFalIRSpSkYpUpCIVqUhFKlKRilSkIhWpSEXaS6LgKNK7jOk4mBhvijwbVuYrAAagkUjjmPLyUeN7ejq7RjIguMi3YVtHdd34eZFIY/WECRNGMff/pKQkVD7SNUIRAMOjRcV16z+pimMzmWUbwuFRt6tqKpl88438+yP14p0i//ZZgGx9ff1Ua+lTJSXmE7FYYo6qntLX1/OeQPJlpN9AkfbNyzfW0s3M/O3m5uZuVfwHQLeuW7euJ28aigA4hKU/Eqm/AUB/MtnyhOs2XKQK1/PCdx4M0l80AfvGfJk4ccp7iOx1Inqyz3C5nghPd3QsX18QFaCoAQ5N0nDY3k6Ef7S3t71SX18/g5lnqOLPedNwsCC5SHvh9cdik09lNier0p0AyFpzHhEpIMsCydeD4WaKJmAvJB8ARORqIs0y28UAQKSniCgxa7rwc0UNcAja/mg0WkdEswF9JZlMronFYhMANKqKeJ7pOdhuqEh7FvpBNXSK4zjlAF701X9oKhGNUUWWmaUIgEMdBYQzg1ftANQYiQMEIjWAlhYBcOhKv43FYtVEOEFEAaAzeKuOCAA4RCS1hdqiCIBDy/4jl8N7AMRVBaoYCBzC0aoAEaBKU/yPNx0UAChGAXu6YA5NIyIOTEHJYCVBhKP910uKUcABuh9nP6nf4Jxc7zOaAKAaAJi5uyDyO2HmzJkhAPZgMAOHGgAEgLd/YvCm/Iuagn9OAABrtcOPDjQHaOOGDRuOxkHSEnaoAIAAIBKpP8N1E1+PRBrH7C9HjAji23oFgMP9/2lzgDnLzMZaPjcAYREA7xDzdeLEhnHM9BNms4Co/8rgvWHMxy/xVYzohkDaFUBjLBYrLSsLvaGqbxOhRFWhqv/U2NhYcTCYgUMFAFDNjQII1opHpNUoMMrDRMG5qMMXfuSIqNZaOm7lypVvA3iNiElE+43h+s2b++ceDGt8yPgAzEYAKBEcgLz9hrYCdU9ExMynBxph8RakqKoqrmlsbAwHfkmxJ/Cd1Ab7acF9rltKqmovgLCv7vFRAIbIuVdEeogQVtUcMx+1eXP/hdjaKVwEwEFOCgBlZZwCtJWIjIhmmenIWGzyyanUm60AHmFmVoUEWuBrY8dOrRzJDmERAHsGAG5ubh5QpZeISIngERGLyBWB4rlFRD0ihEQkx8yTy8uz1wVmgIsAGPq3ebilFPuvFh9IMT0WvHZExDLT2fX19VNTqZZnAHmImQ0RVEQ8Iro2EklMCyICLgJg26QNhks6RGz+HBb7rx0raAahP4vIRoBCquoR8SgR+nKwpN8U0X6AHABCxKOI9JaCxBC92wHAABCNJq5y3cSLkUji0wEIzL4sDlFosx8NsFHVnv0IWm5vb84Q4c/MRESAiFiALnJdtzGValkqIncxswEUqpI1xpwWjSau2c/g3Cs6YBczenT1z5j5GCKcXlVVs767e+ML8PP4shdSST09GzaPHl3TIiLNntf/k56ent79CGAdPbpmM4C8ly/MXKaK8V1dnYuqqye+KOJdSMRVAMSvFNJJFRXVD23a1LkaI2i/gDlAGkBHj65eo0pziFQA+khNTc2Grq6Nfwuuaa8Wp6tr45vd3Z1P7kfmbwHcpEm1qwYGch9h5kk+k1WJ+MjKytHPp9PNL1dXj+5mNmerqgWgzFxGhJmVlaPu6e7utu9mDaAAuLu7c3lV1ZjlgJ4DwKrSnOrq6s6urs7n91ITBPfTZIDk/pYus27dOq+qaky3MXyeqgZJKHKIaEY47Py6rq526ebNfccy81RVtapqmdlVpcru7s5H9uEeDwkToABMd/fGN0aPHvsGgI8DqgDmVFXVdHZ3dz63h2qSgs8TUE9AMv+32U+OVwDiGW9UVnaexmzqAbWAWmZTZ0yJLF/++mPV1VV/B+hCIiqHnyAUZn5/VdWY5d3dG1/dF2130PsAwY07PgiqXwfoHN9rxplVVTUburs7/7YbIDDBZwRbevGTBa8L/7/N54fJlCVtdfWYFYBekndFfVNAx1dUVD2eTidfrqqq6WLmjwamgHzCadXVhz3Y1bXhrQPtD4yEkMQB4EWj8Y8C9N+AlgMYYJYZyWRyVQGDBzN+GztaV1c/1Rg6nJkiAFUDIFV0qyINoDmdblk+6DvbnWMvBci6bv2PmJ3/IyLZgMkhEX25v7/0pHXrlm123cS9zDw3eB9EHFbVpblc78mrV6/uwwHcRzhSYlIHgBeLxWar8h0AXiWSC5LJZNegxA4V/h2Nxk8iwkUAnUVEk4gIqltq9SAC/P8pROQtIn4I0HtSqdbHC863L4tPAGjq1Kmj+vqyzxCZaaqSC5y+sLX21nS67YuxWGyiqvMUEab4TSP++yL27lSq7dLg/u2B0AQjKSnBAMR13ZpwONzb3Nw8MNT7ABCJTJ7NrPOZ+XgRyaniUSL8yVr7qjHhpGp/f9CfXyrCUVVMdxinKWg2sSkXsS+J4JuZTOvvh0EbBJtF4icR0WOFKp2IHFWZm0q13ReNxk9i5kdVEQr8nQAk8uV0uvWWvBC8mwGAQeqeBtluG4/HJ1iLW4xxzrfWZgD6wcCA3rt2betbu3f6cRWuW3U+gOuN4SnW2j9ks/LFNWtWJfcRBIEpSHyHmW/ImwKADCBvi/CJmUxLczSa+KwxfNvW933yPJ3T0dH22DCZpRGfCdxVpo2GYn4sFjtBhP5OZM73PO+rAwObj0ilWm4NmM9Ak1Pg5G05rrxyZggAVv/mo0fqomNiqVTLHeEwTbfWXkNEHykpMS9Go/EP72OWTgAwkf2GtfISEYUDS+URmfHM+otIJFKWTrfeLuLdzMzhQi0RCtHdruvGcQDqBSO9Z83AH8JwhjHmQVV0iMi8TKbtbwXvy45sp84H0wJIyy3HTair6HtgE1dfMv6yp1pVIUTQSCQxzRj6HyKalsvZ89rb2+7bBynMa4ETATyJrSVgy8wleX8AALtu/B4ic77qVqdQxD7LLB9MJpNZvIO7i0dyOZj9BXXfb4z5gypeV3XeHzA/3/q9Q8dJNd8qpsatWP+/Rvrax1/21Ju6cC78jm44mUzra6q5k0VkSShkfheJTJ69D1JoAZhUqvWvqnoLM+dbw42IZJnNF6LRxKUApK+v7ApVeTrQBPl6wQki5lZsLY7RuxkABEDHj49PIHIWAZoxRman0ys6CpylnUvIIjAtIBn4eePtTrl3XG947A902yjC8xmW2rhpEz4mov9wHPof152SwN5XKAUAq+a+LiJ/YeaSredSS4RbI5H4sevWLevxPLpIRNJEFAJAIjJgDH8mEon/M97BohGPUOYTAA2H8VOAa3M5e25bW9va3fWU9Ykmh+bB9v5s+vyS0Zs+M9BJT/1H27N/hwI0b5EdLLUbN7Z2AblPiKgB7C8K1mVPpVABIJPJ9HkeXagqbYE/oKoqRFzBzL+KxWITOzpa0tbSJaqadwhZRDxmujkaTXwgD9B3IwCCcDDxkVDI+Zi19l86OpIv7zbz5zc5dOoSr+/O9326jDfchD4FVY69e8ECEmAu70B1O6lUqlXVfsEY0+S6ky/aRy1gOjpa0qp0HqAbicjxE1OSJaLDRfjOuXNh2ttbniSirzKzk7f7RFRChLvj8fgEvAMNpTwCpT/oDdDvWSsrMpkx/5n3B3aL+QuWeH2/OOmMMN76KTSrXn8os4Zn/d5fxUU7Svh4ADidXnW3tfYFAN+KxWKl+8CAAFQtL3oeLg7+DsyDZI0xc55/Pv5tAEgmW24WkUX5yEBVs8ycsJZ+WsAjercAIBi5mjiF2Zmmqt8DluawGxO3dOFcQwuWeJt+/aHpYWTuYW/AIOQQnFGLYhfdtlEWwhDt9Bz5RV5gDLuq/FHsW0evB8Bpb2992Fr9t4DBNlD1WWbzr5FI4gIAOjCAq0V0BRGHA38gy8wfc93Edfs7NByRTiARLhWRrt7ervt2J1Wr8+czzVtk191xdl1pX9vvWfvGwqqIdQY2ORPu2gPVjVSqZrG1Ng3g8kFpaOylJjCZTOsPrZXfFDiF5JeH6bb6+vqjglzGZarS6/cYgVTVA+gbsVjD8fvTKeT9qMp5FwcN8R3b2NgYVsWZqvLI+vXrN2EX1TI/3FuAJ56YX1qly/7HCfVOxgCyKGVHvNDfxnzq8Vd1PhjzdpnvV2CuAZbmVPGAKk6pqzti7D7a4XxFkj2v7wpr7TMFql6YabS1fFcsFqtOpVqeUcW1gb8QOI1Uqio/nTBhxijsp9Zy3k/Mz9/4zo7BN8QA0NmZa2TmsQA9il3U8hUgP9xjObHl3jvDpX0no1c8kDIcB/0oWaggoA4G6oNFFaQ7POei/C08ZowpCYVy03ewTrSHIMDq1at7iezFqtKxbehnjlblmwEgnW693fPs7QX5gQFmnhEOb/o69lNrubM/mB+JRMqYS+NEOdlevZOKOIYo15FMJjsLAEMAEArZ96gyVHXX8/bmNxma95TX97P3fDcU7rwQm3IewAaksL3U31cWW1xJyxRADlcNnSUcilkAva6qsFYag6wehv7cHkUGTiqVaotG45cy4+HgHEbEZpnNpyORxNOZTOsvc7ne65hHvZeIj1OVARHJEdGXJ02qv7+9fdXzw10vcIab+XV1dWOJQveq2umAyQ5W4f7mWTEAd7julHnBjhr2998vgapE/E0X4czOFnuLx3/HMf9cGlr3FWzOeSAOOoAIJDlnbN8r9+vtdQWLxQqyIqEyDFQ1XAgsXj4ICAoAJSVYl83KADPcoe6xsbExvHnzZk4mk/176hSm021/ikYTNxrD380XhXx/AP8ej8f/2tbWtrK+vv5TqngGwGiAckRUyqw/AppOAZbISDUB5C9eyVgiOoGZxwMUAagOoEkFR4SIaol4JmALBiotCQBiqlTVY+7v3REAdCEMLVji9dw566xSevtW9GUtwFvbyhVghsMhORIhnbHlMN5RqDbv9bySR0vOfXSFf57tfYNcLpcFuMtnwPa+TU9P392q2rgHa2hisVi1L7lzTTrd+j3Pkz8U+AOWmcd4Hm4B5ppVq1atUNVriNgAyqo2a4w5MRpNXrg1TB55GkAAUFtb28potOEcQE7whygpb+e3KYWJaHk63frXwrg5OI0CRMaYHRd45sFu+MXJ08sk9d+w/QJhLWCR74AqgKxKwa96KOdwrrvinpIrV9ygVxBh7s4cQ2GACq8hqEomLlTVD1VUVFyxG+bAALDRaP1ZqhQB8OOZM1t56VJILocrmOUoInJV1RORnDHmzEhk6dxMBr9Npdp+HY3GTzfGfNJa6Q+6jr86blzj/evWLduMYRpGPdw+gPrOTPNiAIv37Ku+CQDQSUTOwABVAugqvFGdD8YC6LpfNh1RJe1Pcnm2BgMhgDXosQhgOKDbajiBRTmFPa/y6b+PvuIKnX8t+1m3HS5gKUBV2DIGromAJTZA77+p6gPLli3r2Q177F+30gVE1A4AFRUVCoDXrm19KxKZfJUxeHirYKgSYf6ECTMeXLv2ld5slq4rKZFTmalORAeM4cPLyvrOB3DHcPkC+ysMNEF9fgfHltp9AS3J5wDSAKnjaHQ7j/smKAEq2Z6cx3p599vOWWvXO+e0dTjzchT/IsKRL3o0/jYYs7UvTGFRCiNSsbLFHv6J98+7ti/4Hd2RGcvleLyflKFVANDYuC5IUE2eyWyOVDUP7WYkIACImY5X9ecJLVmyRPMaL5NpeVRVbvUrhwrf9PERJSWbzgEAPz+gX/Gnkin5t8RXYRhbyvfXmDibZ+jQtGSHiRhVbxmRIVVMB/Bc4ULnmTbhqqUtAFq2/XoKANB3x/QFTokCHvnxuyNGdNTG3nD83CMu/39v68K5ZlBBaLtMpONgRjAH6HUAyGazwTXIXOaQEuU27wYAGIDU1U2OADoewMwCxuVL2VxWFr6xry/3ISI+UlX7iOCo0kUAfg3ApFJtv3HdxOXMfKqIDjDTMdFo/IR0uu3p4dACIykTqAAwfvz4lSKyRlVmF+QTtkv+6EKYLcd8OLoQ5pWfXFgTks1XIhusCQnElOa6vcPmVl7yp9d0IXbG/Pw1qCqdISKbw2F+FQCam5uzwWKf5nd96+zdiMsJABxHphJRGTMdMWlS/PwCJ04B0IoVKzZZa68OmkUdEQGA9yUSifEBc5WIvuG/VhARE9HHD8VUsAIwS5cuzTHjQWY6PRKJjBkqH08EpXmw+QMAaB5sQ1nzh0w4NxE5WJAoyko5i/FX13z2hcfzJeJdMMz6RSA9G9A/NTc3dwdSqxMn1kcANForCvCVdXXu+wHkAIR2pg1EaJyf3VXPGPp+bW3CxdZSrwVg2tuTT6rirqCJJAegxvOoAQCampqcZLLlSVV9whhTEli2DwRmVA4lABRK+N1EZhQQOn83U6ACAE5u48VQDwJ4qAg7vQOjv1F2+dKf6UIYOnWJtztrIeKcbYwzHsCdvv1vZD+8NXGAygFVIqpwHOf+WCx2SsAw3VFoxqyb/LZ0eMxcFwrhd3V1dWML8vvq+wn2O6qSLx0bQMoBoL29PTgv/yyYQCaqmFpbm67DMIyfGZFNoalU6zMi9nlmvr62trZ8ZyDQ+fOZFkDW3jV7suHch9BvPa4MleSyo+8adeXr83W+OjsP97ZJXzOR3ChiV44bN+ZRALRs2TILANbafAaZgzz9BFXzR9et/3okEikrqNpxoUnLZvVVVelmphIRGWDmWY5T+vtAu+XHyFEymVwlgt8HY2izqtQfmB8LAOEwHg06iIiZRpeUcHwv0tIjHgBbHr1qLd3AzLFQqOxfdpr8OHIBAUAN3prHJleOMDvZvrI/hmp/+FmdL4ybYHdRBs7H6xKJxP/ZGGcaEW5YunRpDtu0qXuvAvq2/1gYULAhtITZWcAcfsZ142cV1Dnyks1r1qxKEtHifJUvKPWexBx+eMqUKZMA2IaGhpD/W/S/wfV0E3ktBUJhmpubu4n4z8F5IGKjh5oPUBBBgNvbW54Q8f6b2dxUVzf5hHwqdXAxiObBvrbwtTBnu/8JxoMnFS8+1RI7n+bMGdhJuDc4EvL8DmG+WcQ+lEy23o9t9xyaTCazQVVv8xmgeQdQRcQS0dFE/GAslvhdJJKYjq3NqsZnFr4vIvm+hqBJlI8bGJAnJk1qOD7YBCPM3psioqq6MpVKrcaWUnhTvij2zJboVmnsoagBCq+JAfslEdsSCuG++vr62HYgWDiXFSB389WzTGn/UTIwKtnqTT37w99/rEvnDp3mHeK3vPHj4xOMwe9VsV7VuwKDtqDlPf7Kyp4fWCsvELEhfyMrATC+XVYl4nOJ8LdYLP7NwHTlGhsbw+l0699V6RZjTCjvAIpIlghTHEcej0QmXweAk8nkCiL0A/xwgWZCkP9XIrwamB8QSehQ1ABUoEaRSqU2iuAcIpSp8hPRaMPkYAG54As6yq75rCdOz0aunzP1cw+160IYWrTL+Di/Fa22tJQeASimqnO3lbxtTBMtW7auB8ArTASr0JwFDAMU9Df42gClROZroVDZX2OxhuOXLVuWBZocz+u9yVr7XNAUYgPg5FRR6jj0Q9dNPOO6iRtV9W2Aflvo3BbUk1YHMwoBUP9eViZHJAC2dAInEgm3gAFOJtP6qirmqFINszwViUSmAZD5TU0OzVtkN//mQ3UCOs3aCfMOu/zPy/xEzy6ZTwDUf/pH6A9EdLS1+Gg63foXDP2wZwpsdRWRnp4TxagweEKFYn0vwaoPhLzt94HAR6vq47FY/DJgibd69epea3GJiK4N+gHyZkSCku9xxjg3qeqj6XRzy1DX4WsNygZ/rjlUNEC+e0hdt/5r1mKp6yZ+VJAtc5LJlmdF9GRVdphLHmpoaIjc9KSfm+/ryx7XI9VfLL38+Ud0vg+K3bxvFTF3ENH7rLVnZjItj2LrLt0h16m/X05zDEc39at86aQc/fHzffjKqVmUhxRdfdvcj1EVS4RyInNnNJr4ih/Stb4JyMVB0qewD4JUNWet1+OXfXdU6CmHKkwQViYPBQ2QZ76NRid/U5W+LqJjVHFqwSLYvCaw1n6YmcbncvZuIn/6xz0vH/VwzZXP/s6v6y/Znd21wRau+MWO45wrItdkMqvyzN/p9w3Tx7KW1K1WOXeah/HlwA1nZPHQFQM4q9FCZJsWJqOqKiLWGP5usOEDqVTbY0T6uXzrF7YOmQoB+HkymVyOoWciwNqBSiJUAtohMtB6sAMgv1Y2Gp38TUC+AqAfoLVE9PkCFZnfxeO0t7e9IuJdyRz6oOvGLwWg19x6a24H3T07zPaNG9dYoUo/sNZ7LpVq/c+dSP42GUIi+UBvFvTeOuFx1QLbD9g+QsNYwd2f6sfcozxsypLfkkJbAS4iwky3uO7k9/sxf9svRORbBdvH8lVDb2dp5VCIE8yGRPBiR0fHegzDdBE+wMyXSKT+W4B+BUAfQD2A/pM/cXM7KQi2cq36lbXeUwAtyCeJaMFuLwL7SZW+jxtjagG9sbAGsLPFJ6KpBIqrKuJjlPIrZxiwFujZRHhtDcOQotQB+nNbbpLgzwIIqcp/NTQ0hAFQOt12o4gsDJzCoAlUrwqinUF1hqZgnyNm+SNm9H+HIwQ80ACQSCTxLSL+Vz/0oR4A84Iq187y3ESE7zObunC4bPYepkMVAIzBJ0VsMpVqewK7bDtvClLENJ2YGVCZUKlbFt4KYEoUi5c7eD5lUF0G/O7iflzzgRw29lEeAcY3Bea92aw3L58jCIf5ChF9ze/+1QFmrhLhq7bPfC7Ja6ezROyGXC70wNBRwsEBAIb/8OWvEun1APpUsYkIcwu8cG8nqWK1NvuEiLdOBOfsKeimTp1aCdAsVSz21W/Tbk3qEtEj/BIxpLNva3aJCVCPsOgVB30eMOcIi2lxixtOz+Lbs7PoDUxCIMGqSlcFa0DNzc3dInKZr/3gBNnFS1zXrSlIExsAqK+vP4qZZ4noD1evXvk2hmnC2IEAQJBKlY8bY0JE2sVsP5FKtf51F7Z4S6o4k8n0AfQ6kZ5SkD2k3QAA+vv7xzJzDYDXA+naxSIuCQY58MT8SVrWE0iDGwkBq9YxlrYzqkqApoSFWCDXT7j6tCy+cGIW3f0EQ2BVIQDvi8VihwPwGhsbw5lM2wsi8kNmDololognEYXP3DYRBBXh60U0pZr9vztyEg8WAATePX1JVe4gkrOTyeRzu5D8ISqGcjtAd/hl0ZkhoMk0NTU5+aOgI8lg67xAM2rUqA7Pkwus7b9/N9VoAABUigDlYdBfVhmk3zJwHL/j8bkUY30vMCqsmDZBwUJg8h3Er52exYeneOgeADGpNcaUiDjHAkBZWZkC4JIS8yNVaSVCyJ9ppWcBQFNTEwBYP71MF4p4V/ngH55+wGFxIobTLIzAtDQFIMpFo/HfGGMuILW2s5/MOdMs7jx/AAgprr+vBLc9F8LksYo/faYP46oU6vltilyieDVl8JG7SkGqlo0x1tofptNt1xdIuHXdxL8w8w/8hhBtrqhoO3LZMngAJBpNvEiEZ1Op1s9jBO8L2AumN3GQ55Y91SCu69YShT6tquWAOsHodgcgh0iNKsIAHP8RLuQQIaQKJkKYCLlQiD/b3Nyc2QX4/E0l/s+uB6BWodWlwAOvOZj0sGLBWVms7qYte92oIDJnBjRLmO4KTklYPPSGQU05IITIYJNoLR4A7I0AVQI0vrMzXg+0rXTdxLeItDeZdK8BWs1wC8qBBIDs5SYHBmBVTQMRrgvMifoTOEh86SBLBA+ApwqPCBb+Q5684IFvnYNV/FAgmzQpMYWZTkinW35FpP8IojqyClSWKH78rIM33yZ0dDPKw4q3eoA1PYwx1RZqA1FVwBjFBycLHly2paI9ZlD4qe3trS2um1hOxLNUpVTEOK7rHqOKo4jkLGCJh/0wVfRgfHawBYB0uu3pSCQ+m5kqAw+bVYUBA2N8QbQWSmRVBGQMcy4nJhSikIhszuXs2zsBAAOwzLjecfgzEyc2PGKMfdDzpJ8I/mYOgKpKgMeaDcIGKAsBnX3Afa8aTEt4yPUTiLdCvaZc4Zghf0y3aiFtJ8IsVV/rqIa7envNhevXt27CfpomejACID827nhVPAmgBIASMfEgl9aY/C36yx4K+c/8ZSao4n0Alg5hUwmATSQSo3M5/Zi1dn1JiTVtbck1rpv4MbO5VsRmAYRFgYqwjwYrQGUJ8PO/OZhRKzhnlgcM+AaEGHC2vbaNQ/hg5GdCAVXtZu5dm053rN/WcR5+OhgBID5zzRvW4nOqyiJQIvKI1Aue02P9TajkEYkVsZaZPSLxcjn0G6NvpVKpVYUaZTDArMVpjuOMs9ZbmkwmNwDgXK7v645T2ug4zpnWWguARAtK0wGbvvBAGK+vZVw6y8NhZQLKEVo3EKzkOU6rh9ACCtDY4GFUywelevfbyLiDEQAKgFpbW7sA/DIWS/yXv4lTVVVDRMxE6gQjWUOAhphNCACrcpkx6MxmzZyCdKsMlWwSkQv8p8/AADMVWKqrV6/ura2tPY+o7FYivizYzJEHEKmCHfY1ws1LQrjnJQfR0YIBS0htJIwK+z6BiDYPjsRc161RxZQg0/lQgSnar+NjD0YAbFm0SGTyZACfZ6Yd5IwHm3h/mHRJSW4SgHU7sP1aX18fE6EzrBUAdERd3fpERwdWAjCrV6/uBXB5NDp5MRG+RkTT8gOpg45dJgDV5YpNA8A/VjMIQNgBmMAiqsz88vZOLZ9sDNd7nl1DZH8zXKnekVoL2NOi0VBaQEtLKa0qr/ubK7VfRLIikvMHSOcPzR9Zf0Kothlj2oZ2AJuChlR8gdlUqkrOGC51HPqc/9mZ+WiP0+mWe4m8WSL249bKl0T018zMADwF1ArgEFAe8h1Ev4WMSFUy4TC9VpieBmCI+AbfP8G1QVeSeScAQCOc+boTJyjYeRv/vjHO9SLS76v8HZ4ux0ylIvZnqVTbVUM4fwaAnTQpPsMYehZAacF3s0TeB5PJ5LMAwkFuYPDkMnLd+H3MzjmqsmVrYgF5zOxYK79Ip1svb2hoKMlPRHfdybcZYz7reblvpNNt8/EODo02I5n5sVisuqqqakx3d/dQs4L8dvCa0a+q4gIiGgNQfiDFYGDngorbBsB+qqurq3OQBmAAiMViJUR8PzPXB4+HZ9+UUEiVzqioqH5806bOjgLNxH4x6TADrJaurs77qqqqPQCHAxTG9o/CU1Vc0929MbVhwwbrum589Oixv2Xm81W961Kptu+801nRkTopVBOJhKtqXiAK/bG2tvYwbL83QOBvqFijqheo6tvMVIqtrWT5A8xcqqqbiHBxKpVqHRRT5xkkIvwTZj7Wfw7g1patoBM34jj0eDRaf0lB9GD9BM3S/O4gL5Vq/SaRbVDVOwrOYZmZRWRxOt36l0gkPst1J98OOC8R0dhsVk9MJtt+9E6p/ZFuAggA1dbWloZCpbc5TugSz8s96XkD5wWh0eDWLQPA1tbGjgiFzHcBnBk0WeS5mgPwZyK+IZlsfmmQet3y2nUTNzPzlwPmG4AQ7BDO1+bF37VDEJFniOhua/WJiorQmhUrVmyOxWLhXM4ZFwrpLBFcSIQ5AMqwdW+BR2RPsNYcTYRPEVErM+5dtarl0cHX8m4HQKHN52g0fk8oFDrf8+wLQO7SVCq1rEDN2wJNJgAwaVJ8BjMdQ4QJIrqOmV9OpVpeHPS5fJ3di8VipSLmx8bwZQHzwczGWn0E0GXG8LVbQbFlnGsABDtAhLQquolQAlAdEdUQEYJdvurbfhMSsf+aSrX+YOzYsZXB+Lvt/JkDFk6N5FAvAMEvHSf0SRFvo7W4NpNp/eXWzzSZoKZQOJ5uqHPx4HRyJJKYzowfM/NJAZM5kHQS0ePS6dYXXTfxBjMfHmiS0KDkkQl2am0x8Nh2BJ4wG8da+/N0uvXKIbQPDhTjDwYAbOP9RyKJ+cbQTcwMa+0fiez3k8nkk4MlqbGx0Wwd6OBTc3NzrhAY0Wi0jih0NYAvEXGZquR3HHnM7HievSuTafs0AJ40KT7NGH6UmSZKUKst0EA7yNKpELETaIn8gyJoJ7WHIgB2IxcgsVjsFBH+luM4JwZPAntaFfcQOYtTqZWpnUlTQ0NDVV9f7hhmcy6g84wx4wM1nc8IekTkiOiqXI6PXbOm+e0CM3EE4PwXQKcFfgGC9q1CzUN5jeAnhiQjghvT6da7RirzDxYAYJD9ZteNn6uKq5j5NGMMrLVQ1RWAvgTQKlVdp4oBIlQTYRxACQBHAXCZOWCgWL9M4/sS/kg22WCtzs5k2l4oUNdb1HY0Wv8xIv40QCcQYXyh+g8cTgvochH9rTF6RzKZXPNO5PPfLQDYzlmKRicfySxNqnS6Kt5LBNeYgnGB20yJ08CjV+s/zWubEM0RkXYimptMtjw7hFO2TWzuPweQpwGIiaCaiDxVvMVMK1Kpln8MFWWMdEfrYKsDFG7dBgDMnDkz1NGxsTYUosNEvPHMFFWlbxNRTQETC4Y3qABkmBki8pQIXZ7JtDTvgmlmJ47m4M/JSJX6gx0Ag80C7cibjkYTzzPTsUHFjgsY7/iM1x5A/z2VqvlOkMzZXYmlHSTRdCSr+6HIOcgBIEM4i7Q1nNPNAHvBQAfj76phFhFPxP7OWny3vb3tlQIw7a661pGu2t8tABhK+vJgsCL0XDjMp4oorFVPVVtV9SFj+FdBVrBQXQveheQcovcVSGfpv+dyA/8AbD+zk0omw68Dy7IFEo9DRZKLtGeRBBeX4d1BVLBD6B17GmeRilSkIhWpSEUqUpGKVKQiFalIRSpSkYpUpCIVqUhFKlKRilSkIhWpSEUqUpGKdMDo/wPBYfZhn5HDzgAAAABJRU5ErkJggg==';
const css='.dahr-wm{position:absolute;z-index:4;display:flex;align-items:center;gap:5px;pointer-events:none;user-select:none;opacity:.72;font:700 11px Cairo,system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7);direction:rtl}.dahr-wm img{width:36px;height:36px;background:rgba(255,255,255,.92);border-radius:50%;padding:2px;box-shadow:0 1px 4px rgba(0,0,0,.4)}.dahr-wm.tl{top:8px;left:10px}.dahr-wm.tr{top:8px;right:10px}.dahr-wm.br{bottom:8px;right:10px}.dahr-wm.bl{bottom:8px;left:10px}.dahr-wm.dark{color:#2e1065;text-shadow:none}';
let done=false;window.DAHR_WM=function(pos,dark){if(!done){const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);done=true}const d=document.createElement('div');d.className='dahr-wm '+(pos||'tr')+(dark?' dark':'');d.innerHTML='<img alt="" src="'+L+'"><span>© أ. عبد الحسن الدهر</span>';return d};})();
// PHYS: real 2D physics simulators (canvas) with a control panel. Each sim is driven by an actual physical model.
(function () {
  const CSS = `
#ph-ov{position:fixed;inset:0;z-index:10000;background:rgba(5,8,20,.9);display:none;padding:8px;overflow:auto;font-family:'Cairo',system-ui,sans-serif}
#ph-ov.on{display:block}
.ph{direction:rtl;background:#0d1226;color:#e8ecff;border-radius:14px;max-width:1500px;margin:0 auto;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.5)}
.ph *{box-sizing:border-box}
.ph-top{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#131a35;border-bottom:1px solid #222b52;flex-wrap:wrap}
.ph-title{font-weight:800;font-size:17px;flex:1}
.ph-title small{display:block;font-weight:500;font-size:12px;color:#7fb2ff}
.ph-top button{font-family:inherit;border:0;border-radius:8px;background:#222b52;color:#cdd6ff;font-size:13px;font-weight:700;padding:7px 12px;cursor:pointer}
.ph-top button.x{background:#fff;color:#1e1b4b}
.ph-tabs{display:flex;gap:6px;padding:6px 10px;background:#0f1530;overflow-x:auto}
.ph-tabs button{flex:none;font-family:inherit;border:1px solid #2c3870;background:#141c3d;color:#aab6e8;border-radius:999px;padding:5px 14px;font-size:13px;font-weight:700;cursor:pointer}
.ph-tabs button.on{background:#1d4ed8;border-color:#3b82f6;color:#fff}
.ph-main{display:grid;grid-template-columns:1fr 300px;height:calc(100vh - 116px);min-height:480px}
@media(max-width:820px){.ph-main{grid-template-columns:1fr;height:auto}.ph-view{height:62vh}.ph-cap{font-size:12.5px!important;line-height:1.55!important;padding:5px 9px!important}}
.ph-view{position:relative;background:radial-gradient(ellipse at 50% 30%,#1c2550 0%,#0b1022 80%);touch-action:none}
.ph-view canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ph-cap{position:absolute;left:10px;right:10px;bottom:10px;background:rgba(10,14,35,.9);border:1px solid #3346a0;border-radius:12px;padding:8px 12px;font-size:15px;line-height:1.75;color:#f1f5ff;pointer-events:none}
.ph-cap b{color:#facc15}
.ph-panel{background:#111833;padding:10px;display:flex;flex-direction:column;gap:8px;overflow:auto;border-right:1px solid #222b52}
.ph-row{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.ph-btn{font-family:inherit;border:0;border-radius:10px;background:#1a2349;color:#cfd8ff;font-weight:700;font-size:13px;padding:9px 4px;cursor:pointer;min-height:44px}
.ph-btn.on{background:#2563eb;color:#fff}.ph-btn.warn{background:#b91c1c;color:#fff}.ph-btn.go{background:#16a34a;color:#fff}.ph-btn.gold{background:#eab308;color:#1a1a1a}
.ph-btn.wide{grid-column:span 2}
.ph-sl{background:#151d40;border-radius:10px;padding:6px 10px;font-size:13px}
.ph-sl div{display:flex;justify-content:space-between;color:#aab6e8}
.ph-sl b{color:#7fb2ff;direction:ltr}
.ph-sl input{width:100%;accent-color:#3b82f6;direction:ltr;height:26px}
.ph-sel{background:#151d40;border-radius:10px;padding:6px 10px;font-size:13px;color:#aab6e8;display:flex;justify-content:space-between;align-items:center;gap:6px}
.ph-sel select{font-family:inherit;font-size:13px;background:#0b1023;color:#fff;border:1px solid #2c3870;border-radius:6px;padding:3px}
.ph-meters{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.ph-m{background:#06091a;border:1px solid #23306a;border-radius:10px;padding:6px;text-align:center}
.ph-m span{display:block;font-size:11px;color:#8b97c9}
.ph-m b{font-family:'Courier New',monospace;font-size:19px;color:#4ade80;direction:ltr;display:block}
.ph-m.wide{grid-column:span 2}
.ph-graph{background:#0b1023;border-radius:10px;padding:4px}
.ph-graph canvas{width:100%;height:160px;display:block}
.ph-note{font-size:12.5px;line-height:1.7;color:#c7d2fe;background:#151d40;border-radius:10px;padding:8px}
.ph-note b{color:#facc15}
`;
  let ov, cur = null, raf = 0;
  function ensure() {
    if (ov) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    ov = document.createElement('div'); ov.id = 'ph-ov'; document.body.appendChild(ov);
  }
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // UI helpers handed to sims
  function makeUI(panel) {
    return {
      slider(label, min, max, step, val, fmt, on) {
        const w = el('div', 'ph-sl'); const h = el('div'); const t = el('span', '', label); const v = el('b'); h.append(t, v);
        const i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = val;
        const upd = () => { v.textContent = fmt(+i.value); on(+i.value); };
        i.oninput = upd; w.append(h, i); panel.appendChild(w); upd();
        return { set(x) { i.value = x; upd(); }, get: () => +i.value, el: w, input: i };
      },
      select(label, opts, val, on) {
        const w = el('div', 'ph-sel'); w.append(el('span', '', label)); const s = el('select');
        opts.forEach(([k, t]) => { const o = el('option', '', t); o.value = k; s.appendChild(o); }); s.value = val;
        s.onchange = () => on(s.value); w.appendChild(s); panel.appendChild(w); on(val);
        return { set(x) { s.value = x; on(x); }, el: w };
      },
      row() { const r = el('div', 'ph-row'); panel.appendChild(r); return r; },
      button(parent, text, cls, on) { const b = el('button', 'ph-btn ' + (cls || ''), text); b.onclick = on; (parent || panel).appendChild(b); return b; },
      meters(list) {
        const w = el('div', 'ph-meters'); const out = {};
        list.forEach(([k, label, wide]) => { const m = el('div', 'ph-m' + (wide ? ' wide' : ''), `<span>${label}</span><b>—</b>`); w.appendChild(m); out[k] = m.querySelector('b'); });
        panel.appendChild(w); return out;
      },
      graph() { const w = el('div', 'ph-graph'); const c = el('canvas'); w.appendChild(c); panel.appendChild(w); return c; },
      note(html) { const n = el('div', 'ph-note', html); panel.appendChild(n); return n; },
    };
  }

  function fitCanvas(c) {
    const r = c.getBoundingClientRect(), ow = c.offsetWidth || r.width, oh = c.offsetHeight || r.height;
    const d = Math.min(4, (window.devicePixelRatio || 1) * Math.max(1, r.width / (ow || 1)));
    const w = Math.max(10, Math.round(ow * d)), h = Math.max(10, Math.round(oh * d));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    return { w: ow, h: oh, d };
  }

  const SIMS = {};
  function open(name, preset) {
    ensure(); close();
    const S = SIMS[name]; if (!S) { console.warn('no sim', name); return; }
    const root = el('div', 'ph');
    const only = preset && preset.only; // open one mode as a standalone lab (no mode tabs)
    const top = el('div', 'ph-top', `<div class="ph-title">${(only && preset.title) || S.title}<small>${(only && preset.sub) || S.sub || ''}</small></div>`);
    const bReset = el('button', '', '↺ إعادة'); const bPause = el('button', '', '⏸ إيقاف'); const bX = el('button', 'x', '✕ إغلاق');
    top.append(bReset, bPause, bX);
    const tabs = el('div', 'ph-tabs');
    const main = el('div', 'ph-main'); const view = el('div', 'ph-view'); const cv = el('canvas'); const cap = el('div', 'ph-cap'); view.append(cv, cap); if (window.DAHR_WM) view.appendChild(DAHR_WM('tr'));
    const panel = el('div', 'ph-panel'); main.append(view, panel);
    root.append(top); if (S.modes && !only) root.append(tabs); root.append(main);
    ov.innerHTML = ''; ov.appendChild(root); ov.classList.add('on');
    let paused = false;
    const ctx = cv.getContext('2d');
    const api = { canvas: cv, ctx, view, cap(html) { cap.innerHTML = html; cap.style.display = html ? '' : 'none'; }, fit: () => fitCanvas(cv) };
    let inst = null, mode = null;
    function start(m) {
      mode = m; panel.innerHTML = '';
      [...tabs.children].forEach(b => b.classList.toggle('on', b.dataset.m === m));
      inst = S.create(api, makeUI(panel), m, preset); preset = null;
    }
    if (S.modes) S.modes.forEach(([k, t]) => { const b = el('button', '', t); b.dataset.m = k; b.onclick = () => start(k); tabs.appendChild(b); });
    bX.onclick = close; bReset.onclick = () => start(mode);
    bPause.onclick = () => { paused = !paused; bPause.textContent = paused ? '▶ متابعة' : '⏸ إيقاف'; };
    const m0 = (preset && preset.mode) || (S.modes ? S.modes[0][0] : null);
    start(m0);
    let last = performance.now();
    cur = { stop() { cancelAnimationFrame(raf); } };
    const loop = t => {
      const dt = Math.max(0, Math.min(0.05, (t - last) / 1000)); last = Math.max(last, t);
      const f = fitCanvas(cv), VW = 820, sc = f.w < VW ? f.w / VW : 1; ctx.setTransform(f.d * sc, 0, 0, f.d * sc, 0, 0);
      if (inst) { if (!paused) inst.step(dt); inst.draw(ctx, f.w / sc, f.h / sc); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const esc = e => { if (e.key === 'Escape') close(); }; addEventListener('keydown', esc); cur.esc = esc;
  }
  function close() { if (cur) { cur.stop(); removeEventListener('keydown', cur.esc); cur = null; } if (ov) { ov.classList.remove('on'); ov.innerHTML = ''; } }

  // drawing helpers
  const H = {
    wlColor(nm) { // visible spectrum -> rgb; UV shown violet-grey, IR dark red
      let r = 0, g = 0, b = 0;
      if (nm < 380) return 'rgb(170,120,255)';
      if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
      else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else if (nm <= 780) { r = 1; } else return 'rgb(140,30,30)';
      const f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (780 - nm) / 80 : 1;
      return `rgb(${Math.round(255 * Math.pow(r * f, .8))},${Math.round(255 * Math.pow(g * f, .8))},${Math.round(255 * Math.pow(b * f, .8))})`;
    },
    text(ctx, s, x, y, o = {}) { ctx.save(); ctx.font = `${o.w || 700} ${o.s || 13}px Cairo,system-ui,sans-serif`; ctx.fillStyle = o.c || '#e8ecff'; ctx.textAlign = o.a || 'center'; ctx.textBaseline = o.b || 'middle'; ctx.direction = o.dir || 'rtl'; ctx.fillText(s, x, y); ctx.restore(); },
    rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); },
    arrow(ctx, x1, y1, x2, y2, c, w = 2, hs = 8) { ctx.save(); ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hs * Math.cos(a - .4), y2 - hs * Math.sin(a - .4)); ctx.lineTo(x2 - hs * Math.cos(a + .4), y2 - hs * Math.sin(a + .4)); ctx.fill(); ctx.restore(); },
    // graph: axes with labels; returns mapping
    plot(c, o) {
      const f = fitCanvas(c), g = c.getContext('2d'); g.setTransform(f.d, 0, 0, f.d, 0, 0); g.clearRect(0, 0, f.w, f.h);
      const L = 34, R = 8, T = 16, B = 22, W = f.w - L - R, Hh = f.h - T - B;
      const X = x => L + (x - o.x0) / (o.x1 - o.x0) * W, Y = y => T + Hh - (y - o.y0) / (o.y1 - o.y0) * Hh;
      g.strokeStyle = '#2a355f'; g.lineWidth = 1; g.beginPath();
      for (let i = 0; i <= 4; i++) { const yy = T + Hh * i / 4; g.moveTo(L, yy); g.lineTo(L + W, yy); }
      g.stroke(); g.strokeStyle = '#8b97c9'; g.lineWidth = 1.4; g.beginPath();
      const zx = o.x0 < 0 && o.x1 > 0 ? X(0) : L, zy = o.y0 < 0 && o.y1 > 0 ? Y(0) : T + Hh;
      g.moveTo(L, zy); g.lineTo(L + W, zy); g.moveTo(zx, T); g.lineTo(zx, T + Hh); g.stroke();
      H.text(g, o.xl, L + W - 2, f.h - 8, { s: 11, a: 'right', c: '#aab6e8', dir: 'ltr' });
      H.text(g, o.yl, zx + 4, T - 7, { s: 11, a: 'left', c: '#aab6e8', dir: 'ltr' });
      (o.xt || []).forEach(v => H.text(g, String(v), X(v), zy + 9, { s: 10, c: '#7f8bbd', dir: 'ltr' }));
      return { g, X, Y, f };
    },
  };
  window.PHYS = { register(name, def) { SIMS[name] = def; }, open, close, H, has: n => !!SIMS[n] };
})();
// Photoelectric effect: real model. Photon energy E=1240/λ eV; electron emitted only if E>w with KE uniform in [0, E-w]
// and direction uniform in ±70°; motion between plates under uniform field a = V/d (e/m = 1, d = 1). Collected if it reaches C
// before hitting the tube wall. The ammeter reading is the same model evaluated by Monte Carlo, so curve and animation agree.
(function () {
  const H = PHYS.H;
  const METALS = [['Cs', 'سيزيوم (w = 2.1 eV)', 2.1], ['Na', 'صوديوم (w = 2.3 eV)', 2.3], ['Ca', 'كالسيوم (w = 2.9 eV)', 2.9],
    ['Zn', 'خارصين (w = 4.3 eV)', 4.3], ['Cu', 'نحاس (w = 4.7 eV)', 4.7], ['Pt', 'بلاتين (w = 6.35 eV)', 6.35]];
  const HALF = 0.5; // tube half-height in units of d
  const VS = 0.45;
  const SPREAD = 70; // emission half-angle (deg): oblique electrons need a larger positive V, giving the gradual rise of figure (6)   // drawing squeezes the vertical so the tube looks slender like the book's figure
  // fixed random samples (KE fraction u, angle th) so the curve is smooth and reproducible
  const SAMP = []; { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 1500; i++) SAMP.push([r(), (r() * 2 - 1) * SPREAD * Math.PI / 180]); }
  function collected(KE, th, V) { // does an electron with KE (eV), angle th reach the collector?
    const v = Math.sqrt(2 * KE), vx = v * Math.cos(th), vy = Math.abs(v * Math.sin(th)), a = V;
    let t;
    if (Math.abs(a) < 1e-6) { if (vx <= 1e-9) return false; t = 1 / vx; }
    else { const D = vx * vx + 2 * a; if (D < 0) return false; t = (-vx + Math.sqrt(D)) / a; if (!(t > 0)) return false; }
    return vy * t < HALF;
  }
  function fraction(KEmax, V) { if (KEmax <= 0) return 0; let n = 0; for (const [u, th] of SAMP) if (collected(u * KEmax, th, V)) n++; return n / SAMP.length; }

  PHYS.register('photo', {
    title: 'محاكي الظاهرة الكهروضوئية', sub: 'تحكم بالضوء والمعدن وجهد الجامع، وراقب الأميتر والمنحنى',
    create(api, ui, mode, pre) {
      pre = pre || {};
      const S = { on: pre.lamp !== false && pre.lamp !== 'off', I: pre.I ?? 60, nm: pre.nm ?? 400, w: 2.3, V: pre.V ?? 1, metal: pre.metal || 'Na', graph: ({IV:'iv',KEf:'kf',II:'ii'})[pre.graph] || pre.graph || 'iv' };
      const ph = [], el = [], flashes = []; let acc = 0, Ishow = 0, pins = [], hits = 0, hitT = 0;
      const E = () => 1240 / S.nm, KEm = () => Math.max(0, E() - S.w), f14 = () => 2.998e17 / S.nm / 1e14;
      const ISCALE = 0.08; // µA per % intensity when every electron is collected
      const current = (V = S.V) => S.on && E() > S.w ? ISCALE * S.I * fraction(KEm(), V) : 0;
      let curve = []; const recalc = () => { curve = []; for (let V = -7; V <= 7.001; V += 0.1) curve.push([V, current(V)]); };

      const top = ui.row();
      const bLamp = ui.button(top, '', '', () => { S.on = !S.on; sync(); });
      const bAuto = ui.button(top, '🎯 أوجد جهد القطع', 'gold', () => { autoStop = true; });
      const sI = ui.slider('شدة الضوء', 0, 100, 1, S.I, v => v + ' %', v => { S.I = v; sync(); });
      const sL = ui.slider('الطول الموجي للضوء', 120, 800, 1, S.nm, v => v + ' nm', v => { S.nm = v; sync(); });
      ui.select('معدن اللوح الباعث', METALS.map(m => [m[0], m[1]]), S.metal, k => { S.metal = k; S.w = METALS.find(m => m[0] === k)[2]; sync(); });
      const sV = ui.slider('فرق الجهد (الجامع C نسبة إلى الباعث E)', -7, 7, 0.05, S.V, v => (v > 0 ? '+' : '') + v.toFixed(2) + ' V', v => { S.V = v; sync(); });
      ui.select('المخطط', [['iv', 'التيار – فرق الجهد'], ['kf', 'KEmax – التردد'], ['ii', 'تيار الإشباع – الشدة']], S.graph, k => { S.graph = k; });
      const G = ui.graph();
      const M = ui.meters([['A', 'الأميتر (µA)'], ['V', 'الفولطميتر (V)'], ['E', 'طاقة الفوتون hf (eV)'], ['K', 'KEmax (eV)'], ['S', 'جهد القطع Vs (V)'], ['F', 'تردد العتبة f₀ (×10¹⁴ Hz)']]);
      const r2 = ui.row();
      ui.button(r2, '📌 ثبّت المنحنى', '', () => { pins.push({ c: curve.slice(), col: H.wlColor(S.nm), lab: `${S.nm}nm ${S.I}%` }); if (pins.length > 4) pins.shift(); });
      ui.button(r2, '🧹 امسح', '', () => { pins = []; });
      ui.note('جرّب: <b>أطفئ</b> المصباح، ثم زد <b>الشدة</b> وراقب تيار الإشباع، ثم غيّر <b>الطول الموجي</b> وراقب جهد القطع، ثم اجعل الجهد <b>سالباً</b> حتى ينعدم التيار.');
      let autoStop = false;
      function sync() {
        bLamp.textContent = S.on ? '🌑 ضع الخلية في الظلام' : '💡 أضئ الخلية'; bLamp.className = 'ph-btn ' + (S.on ? '' : 'on');
        recalc();
      }
      sync();

      function caption() {
        const e = E();
        if (!S.on) return 'الخلية في <b>الظلام</b>: لا تسقط فوتونات على اللوح الباعث، فلا تتحرر إلكترونات، ولذلك <b>قراءة الأميتر صفر</b> مهما كان فرق الجهد.';
        if (S.I === 0) return 'الشدة صفر: لا فوتونات، فلا تيار.';
        if (e <= S.w) return `طاقة الفوتون <b>${e.toFixed(2)} eV</b> أقل من دالة الشغل <b>${S.w} eV</b>، أي أن التردد أقل من تردد العتبة: <b>لا تتحرر الإلكترونات مهما زادت الشدة</b>، والفوتونات تُمتص فقط.`;
        const vs = KEm();
        if (S.V <= -vs) return `جهد الجامع السالب (${S.V.toFixed(2)} V) أكبر مقداراً من جهد القطع <b>${vs.toFixed(2)} V</b>: كل إلكترون يتوقف ويعود قبل الوصول إلى الجامع، ف<b>التيار صفر</b>. (e·Vs = KEmax)`;
        if (S.V < 0) return `الجهد سالب: المجال يعرقل الإلكترونات، فيصل فقط من طاقته الحركية أكبر من e×${(-S.V).toFixed(2)}. ولذلك <b>يقل التيار</b> كلما زاد الجهد السالب.`;
        const fr = fraction(vs, S.V);
        if (fr > 0.94) return `<b>تيار الإشباع</b>: كل الإلكترونات المتحررة تصل إلى الجامع، فزيادة الجهد لا تزيد التيار. وتيار الإشباع يتناسب مع <b>الشدة</b> (عدد الفوتونات).`;
        return `الجهد موجب: المجال يجذب الإلكترونات نحو الجامع فيزداد التيار مع زيادة الجهد، لأن الإلكترونات المائلة كانت تضيع على جدار الأنبوبة.`;
      }

      // geometry (px), recomputed each frame — tube drawn like the malzama's figure (4)/(5)
      let geo;
      function layout(w, h) {
        const tw = Math.max(260, Math.min(w * 0.62, 680, (h - 250) / 0.7));
        const d = tw * 0.7, R = HALF * d * VS * 1.1, ry = HALF * d * VS * 0.96, crx = R * 0.3, prx = R * 0.22;
        const cx = w * 0.45, cy = 60 + R + Math.max(110, R * 1.7);
        const x0 = cx - tw / 2, x1 = cx + tw / 2, xE = cx + d / 2, xC = cx - d / 2;
        const lamp = [xC + d * 0.1, cy - R - Math.max(110, R * 1.7)];
        // quartz window = side tube on the line from E's centre to the lamp
        const vx = lamp[0] - xE, vy = lamp[1] - cy, len = Math.hypot(vx, vy), ux = vx / len, uy = vy / len;
        const tb = (R * 0.92) / -vy * len; // distance from E centre to where the line meets the tube top
        const wb = [xE + ux * tb, cy + uy * tb], wl = Math.min(len - tb - 34, R * 0.95), we = [wb[0] + ux * wl, wb[1] + uy * wl];
        const xl = x0 - crx - 34, xr = x1 + crx + 34, yv = cy + R + 66, yb = yv + 66;
        geo = { tw, d, R, ry, crx, prx, cx, cy, x0, x1, xE, xC, lamp, ux, uy, wb, we, ww: R * 0.5, xl, xr, yv, yb };
      }
      const toPx = (s, y) => [geo.xE - s * geo.d, geo.cy + y * geo.d * VS];

      return {
        step(dt) {
          if (autoStop) { const t = -KEm(); if (!S.on || E() <= S.w) autoStop = false; else { const nv = Math.max(t, S.V - 3 * dt); sV.set(+nv.toFixed(2)); if (nv <= t + 1e-3) autoStop = false; } }
          // emit photons along the beam
          if (S.on && S.I > 0) { acc += dt * S.I * 0.35; while (acc > 1) { acc--; ph.push({ t: 0, off: (Math.random() - .5) * 1.7 }); } }
          for (const p of ph) p.t += dt / 0.9;
          for (let i = ph.length - 1; i >= 0; i--) if (ph[i].t >= 1) {
            const p = ph.splice(i, 1)[0];
            const y = p.off * HALF;
            if (E() > S.w) {
              const KE = Math.random() * KEm(), th = (Math.random() * 2 - 1) * SPREAD * Math.PI / 180, v = Math.sqrt(2 * KE);
              el.push({ s: 0, y, vx: v * Math.cos(th), vy: v * Math.sin(th), life: 0 });
            } else flashes.push({ y, t: 0 });
          }
          const tau = 1.6; const mdt = dt / tau;
          for (let i = el.length - 1; i >= 0; i--) {
            const e = el[i]; e.vx += S.V * mdt; e.s += e.vx * mdt; e.y += e.vy * mdt; e.life += dt;
            if (e.s >= 1) { el.splice(i, 1); hits++; continue; }
            if (Math.abs(e.y) > HALF) { flashes.push({ y: e.y, s: e.s, t: 0, wall: 1 }); el.splice(i, 1); } else if (e.s < 0 || e.life > 12) el.splice(i, 1);
          }
          for (let i = flashes.length - 1; i >= 0; i--) { flashes[i].t += dt; if (flashes[i].t > .5) flashes.splice(i, 1); }
          const target = current(); Ishow += (target - Ishow) * Math.min(1, dt * 4);
          hitT += dt;
        },
        draw(g, w, h) {
          layout(w, h); g.clearRect(0, 0, w, h);
          const { cx, cy, tw, R, ry, crx, prx, x0, x1, xE, xC, wb, we, ww, ux, uy, xl, xr, yv, yb } = geo;
          const col = H.wlColor(S.nm), [lx, ly] = geo.lamp, lit = S.on && S.I > 0;
          const pos = S.V >= 0; // + on collector C when V ≥ 0
          if (!S.on) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, w, h); }
          const ell = (x, y, rx, ry2) => { g.beginPath(); g.ellipse(x, y, rx, ry2, 0, 0, Math.PI * 2); };
          const wire = '#a5b4fc';

          // ---- circuit (behind the tube), as in figure (5): A in series on E side, V across the source, variable DC source
          g.strokeStyle = wire; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath();
          g.moveTo(x1 + crx * 0.3, cy); g.lineTo(xr, cy); g.lineTo(xr, yb); g.lineTo(cx + 34, yb);
          g.moveTo(cx - 34, yb); g.lineTo(xl, yb); g.lineTo(xl, cy); g.lineTo(x0 - crx * 0.3, cy);
          g.moveTo(xl, yv); g.lineTo(cx - 24, yv); g.moveTo(cx + 24, yv); g.lineTo(xr, yv); g.stroke();
          for (const [x, y] of [[xl, yv], [xr, yv]]) { g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fillStyle = wire; g.fill(); }
          // voltmeter
          g.beginPath(); g.arc(cx, yv, 22, 0, 7); g.fillStyle = '#facc15'; g.fill(); g.strokeStyle = '#3b2f00'; g.lineWidth = 2; g.stroke();
          H.text(g, 'V', cx, yv + 1, { s: 18, c: '#1e1b4b', dir: 'ltr' });
          H.text(g, `${S.V.toFixed(2)} V`, cx - 70, yv - 13, { s: 14, c: '#fde68a', dir: 'ltr' });
          H.text(g, 'فولطميتر', cx + 62, yv - 13, { s: 11, c: '#cbd5ff' });
          // variable DC source: long plate = +, connected to C when V ≥ 0
          { const bx = cx, L = pos ? -1 : 1; g.strokeStyle = '#fde68a'; g.lineCap = 'round';
            const plate = (x, hh, lw) => { g.lineWidth = lw; g.beginPath(); g.moveTo(x, yb - hh); g.lineTo(x, yb + hh); g.stroke(); };
            plate(bx + L * 22, 20, 3); plate(bx + L * 8, 11, 5); plate(bx - L * 8, 20, 3); plate(bx - L * 22, 11, 5);
            g.strokeStyle = '#fb923c'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(bx - 30, yb + 24); g.lineTo(bx + 30, yb - 26); g.stroke();
            g.beginPath(); g.moveTo(bx + 30, yb - 26); g.lineTo(bx + 19, yb - 24); g.lineTo(bx + 26, yb - 16); g.closePath(); g.fillStyle = '#fb923c'; g.fill(); g.lineCap = 'butt';
            H.text(g, '+', bx + L * 34, yb - 24, { s: 16, c: '#f87171' }); H.text(g, '−', bx - L * 34, yb - 24, { s: 16, c: '#60a5fa' });
            H.text(g, 'مصدر فولطية مستمرة يمكن تغيير جهده', bx, yb + 36, { s: 12, c: '#cbd5ff' }); }
          // ammeter (analog) on the E side
          { const ay = (cy + yv) / 2 + 6; g.beginPath(); g.arc(xr, ay, 27, 0, 7); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = '#facc15'; g.lineWidth = 2.5; g.stroke();
            g.strokeStyle = 'rgba(250,204,21,.5)'; g.lineWidth = 1; for (let k = 0; k <= 5; k++) { const a = Math.PI * (1.15 + 0.14 * k); g.beginPath(); g.moveTo(xr + 18 * Math.cos(a), ay + 10 + 18 * Math.sin(a)); g.lineTo(xr + 23 * Math.cos(a), ay + 10 + 23 * Math.sin(a)); g.stroke(); }
            const full = ISCALE * 100, ang = Math.PI * (1.15 + 0.7 * Math.min(1, Ishow / full));
            g.strokeStyle = '#f87171'; g.lineWidth = 2; g.beginPath(); g.moveTo(xr, ay + 10); g.lineTo(xr + 24 * Math.cos(ang), ay + 10 + 24 * Math.sin(ang)); g.stroke();
            H.text(g, 'µA', xr, ay + 17, { s: 10, c: '#facc15', dir: 'ltr' }); H.text(g, Ishow.toFixed(2), xr + 50, ay - 4, { s: 14, c: '#4ade80', dir: 'ltr' });
            H.text(g, 'أميتر', xr + 50, ay + 14, { s: 11, c: '#cbd5ff' }); }

          // ---- quartz window (side tube) and light source
          { const px = -uy * ww / 2, py = ux * ww / 2;
            g.save(); g.beginPath(); g.moveTo(wb[0] + px, wb[1] + py); g.lineTo(we[0] + px, we[1] + py); g.lineTo(we[0] - px, we[1] - py); g.lineTo(wb[0] - px, wb[1] - py); g.closePath();
            const gw = g.createLinearGradient(wb[0] + px, wb[1] + py, wb[0] - px, wb[1] - py); gw.addColorStop(0, 'rgba(200,215,255,.30)'); gw.addColorStop(.45, 'rgba(235,242,255,.10)'); gw.addColorStop(1, 'rgba(120,140,200,.28)');
            g.fillStyle = gw; g.fill(); g.strokeStyle = 'rgba(190,205,255,.75)'; g.lineWidth = 1.6; g.stroke();
            g.translate(we[0], we[1]); g.rotate(Math.atan2(uy, ux)); g.beginPath(); g.ellipse(0, 0, ww * 0.16, ww / 2, 0, 0, 7);
            g.fillStyle = 'rgba(165,243,252,.35)'; g.fill(); g.strokeStyle = 'rgba(165,243,252,.9)'; g.stroke(); g.restore();
            H.text(g, 'نافذة كوارتز', we[0] - ww - 50, we[1] + 6, { s: 12, c: '#a5f3fc' }); }
          { g.save(); g.translate(lx, ly); g.rotate(Math.atan2(-uy, -ux));
            g.fillStyle = '#2b3359'; H.rr(g, -14, -20, 46, 40, 9); g.fill(); g.strokeStyle = '#4b5694'; g.lineWidth = 1.5; g.stroke();
            g.beginPath(); g.arc(-12, 0, 15, 0, 7); g.fillStyle = lit ? col : '#333'; g.shadowColor = col; g.shadowBlur = lit ? 10 + S.I * 0.3 : 0; g.fill(); g.restore();
            H.text(g, S.on ? 'مصدر ضوئي' : 'المصباح مطفأ', lx - 6, ly - 34, { s: 12, c: '#cbd5ff' }); }

          // ---- glass tube (evacuated cylinder)
          g.save();
          g.beginPath(); g.moveTo(x0, cy - R); g.lineTo(x1, cy - R); g.ellipse(x1, cy, crx, R, 0, -Math.PI / 2, Math.PI / 2); g.lineTo(x0, cy + R); g.ellipse(x0, cy, crx, R, 0, Math.PI / 2, Math.PI * 1.5); g.closePath();
          const gt = g.createLinearGradient(0, cy - R, 0, cy + R);
          gt.addColorStop(0, 'rgba(220,230,255,.30)'); gt.addColorStop(.18, 'rgba(200,215,255,.12)'); gt.addColorStop(.6, 'rgba(120,140,210,.10)'); gt.addColorStop(1, 'rgba(70,85,150,.32)');
          g.fillStyle = gt; g.fill(); g.strokeStyle = 'rgba(190,205,255,.75)'; g.lineWidth = 2; g.stroke();
          ell(x1, cy, crx, R); g.fillStyle = 'rgba(150,165,220,.16)'; g.fill(); g.strokeStyle = 'rgba(190,205,255,.55)'; g.lineWidth = 1.5; g.stroke();
          g.globalAlpha = .14; g.fillStyle = '#fff'; H.rr(g, x0 + crx * 1.3, cy - R * 0.8, tw - crx * 2.3, R * 0.07, R * 0.035); g.fill(); g.globalAlpha = 1;
          g.restore();
          H.text(g, 'أنبوبة مفرغة من الهواء', cx, cy + R + 18, { s: 12, c: '#9fb0e8' });
          // electrode leads through the end caps
          g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.beginPath(); g.moveTo(xE + prx * 0.6, cy); g.lineTo(x1 + crx * 0.3, cy); g.moveTo(xC - prx * 0.6, cy); g.lineTo(x0 - crx * 0.3, cy); g.stroke();

          // ---- beam through the window onto the emitter
          if (lit) { g.save(); g.globalAlpha = 0.06 + S.I / 100 * 0.2; g.fillStyle = col; g.beginPath();
            g.moveTo(lx - uy * 10, ly + ux * 10); g.lineTo(xE - prx * 0.4, cy - ry * 0.85); g.lineTo(xE - prx * 0.4, cy + ry * 0.85); g.lineTo(lx + uy * 10, ly - ux * 10); g.fill(); g.restore(); }

          // ---- plates (discs seen obliquely, as in the book): E = emitter/cathode, C = collector/anode
          const plate = (x, base, edge, sign) => {
            const pg = g.createLinearGradient(x - prx, cy - ry, x + prx, cy + ry); pg.addColorStop(0, '#f1f5f9'); pg.addColorStop(.45, base); pg.addColorStop(1, edge);
            g.save(); ell(x, cy, prx, ry); g.fillStyle = pg; g.shadowColor = sign > 0 ? '#f87171' : '#60a5fa'; g.shadowBlur = Math.abs(S.V) > 0.02 ? 12 : 0; g.fill();
            g.shadowBlur = 0; g.lineWidth = 2.5; g.strokeStyle = Math.abs(S.V) > 0.02 ? (sign > 0 ? '#f87171' : '#60a5fa') : '#3b82b0'; g.stroke(); g.restore();
          };
          plate(xC, '#bfe3f7', '#4f8fc4', pos ? 1 : -1);
          plate(xE, '#d6dde8', '#8592a8', pos ? -1 : 1);
          // labels with live polarity
          const badge = (x, y, plus) => { if (Math.abs(S.V) <= 0.02) return; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fillStyle = plus ? '#dc2626' : '#2563eb'; g.fill(); H.text(g, plus ? '+' : '−', x, y + 0.5, { s: 15, c: '#fff' }); };
          const ty = cy - R - 30;
          H.text(g, 'اللوح الجامع C', xC - 6, ty, { s: 13, c: '#e0e7ff' }); H.text(g, '(الأنود)', xC - 6, ty + 16, { s: 11, c: '#a5b4fc' });
          H.text(g, 'اللوح الباعث E', xE + 10, ty, { s: 13, c: '#e0e7ff' }); H.text(g, '(الكاثود)', xE + 10, ty + 16, { s: 11, c: '#a5b4fc' });
          g.strokeStyle = 'rgba(165,180,252,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(xC - 6, ty + 24); g.lineTo(xC, cy - ry); g.moveTo(xE + 10, ty + 24); g.lineTo(xE, cy - ry); g.stroke();
          badge(xC - 62, ty + 6, pos); badge(xE + 66, ty + 6, !pos);
          if (S.V < -0.02) H.text(g, 'القطبية معكوسة: الباعث موجب والجامع سالب', cx, cy + R + 34, { s: 12, c: '#fca5a5' });

          // ---- photons (wave packets) travelling from the lamp to the emitter face
          for (const p of ph) {
            const tx = xE - prx * 0.5, ty2 = cy + p.off * HALF * geo.d * VS * 0.9;
            const x = lx + (tx - lx) * p.t, y = ly + (ty2 - ly) * p.t, ang = Math.atan2(ty2 - ly, tx - lx);
            g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = col; g.lineWidth = 2; g.shadowColor = col; g.shadowBlur = 6; g.beginPath();
            const k = 2 * Math.PI / Math.max(5, S.nm / 40);
            for (let i = -14; i <= 14; i++) { const a = Math.exp(-i * i / 70) * 5; const yy = a * Math.sin(k * i); i === -14 ? g.moveTo(i, yy) : g.lineTo(i, yy); }
            g.stroke(); g.restore();
          }
          for (const f of flashes) {
            if (f.wall) { const [x] = toPx(f.s, 0), y = cy + Math.sign(f.y) * R; g.beginPath(); g.arc(x, y, 3 + f.t * 8, 0, 7); g.strokeStyle = `rgba(56,189,248,${1 - f.t * 2})`; g.lineWidth = 1.5; g.stroke(); continue; }
            const [x, y] = toPx(0, f.y * 0.9); g.beginPath(); g.arc(x - prx * 0.5, y, 4 + f.t * 16, 0, 7); g.strokeStyle = `rgba(255,140,60,${1 - f.t * 2})`; g.lineWidth = 2; g.stroke();
          }
          // electrons
          for (const e of el) { const [x, y] = toPx(e.s, e.y); g.beginPath(); g.arc(x, y, 4.2, 0, 7); g.fillStyle = '#38bdf8'; g.shadowColor = '#38bdf8'; g.shadowBlur = 8; g.fill(); g.shadowBlur = 0; H.text(g, '−', x, y - 0.5, { s: 10, c: '#002' }); }
          if (Ishow > 0.05 && S.V >= -0.02) H.text(g, '← الإلكترونات الضوئية تنتقل من E إلى C', cx, cy + R + 34, { s: 11, c: '#7dd3fc' });
          // energy box
          const e = E(); H.text(g, `hf = ${e.toFixed(2)} eV   ،   w = ${S.w} eV   ،   KEmax = hf − w = ${Math.max(0, e - S.w).toFixed(2)} eV`, cx, 18, { s: 13, c: e > S.w ? '#86efac' : '#fca5a5', dir: 'ltr' });

          // meters + caption
          M.A.textContent = Ishow.toFixed(3); M.V.textContent = S.V.toFixed(2); M.E.textContent = e.toFixed(2);
          M.K.textContent = Math.max(0, e - S.w).toFixed(2); M.S.textContent = e > S.w ? '−' + (e - S.w).toFixed(2) : '—'; M.F.textContent = (S.w / 4.1357e-15 / 1e14).toFixed(2);
          api.cap(caption());
          // graph
          if (S.graph === 'iv') {
            const ymax = Math.max(1, ...pins.flatMap(p => p.c.map(q => q[1])), ...curve.map(q => q[1])) * 1.1;
            const P = H.plot(G, { x0: -7, x1: 7, y0: 0, y1: ymax, xl: 'V (V)', yl: 'I (µA)', xt: [-6, -4, -2, 2, 4, 6] });
            for (const p of pins) { P.g.strokeStyle = p.col; P.g.globalAlpha = .55; P.g.lineWidth = 2; P.g.setLineDash([5, 4]); P.g.beginPath(); p.c.forEach(([x, y], i) => i ? P.g.lineTo(P.X(x), P.Y(y)) : P.g.moveTo(P.X(x), P.Y(y))); P.g.stroke(); P.g.setLineDash([]); P.g.globalAlpha = 1; }
            P.g.strokeStyle = col; P.g.lineWidth = 2.5; P.g.beginPath(); curve.forEach(([x, y], i) => i ? P.g.lineTo(P.X(x), P.Y(y)) : P.g.moveTo(P.X(x), P.Y(y))); P.g.stroke();
            P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.V), P.Y(current()), 5, 0, 7); P.g.fill();
            if (e > S.w) H.text(P.g, '−Vs', P.X(-(e - S.w)), P.Y(0) + 9, { s: 11, c: '#fca5a5', dir: 'ltr' });
          } else if (S.graph === 'kf') {
            const P = H.plot(G, { x0: 0, x1: 25, y0: -7, y1: 8, xl: 'f (×10¹⁴ Hz)', yl: 'KEmax (eV)', xt: [5, 10, 15, 20] });
            const f0 = S.w / 0.41357; P.g.strokeStyle = '#94a3b8'; P.g.setLineDash([4, 4]); P.g.beginPath(); P.g.moveTo(P.X(0), P.Y(-S.w)); P.g.lineTo(P.X(f0), P.Y(0)); P.g.stroke(); P.g.setLineDash([]);
            P.g.strokeStyle = '#facc15'; P.g.lineWidth = 2.5; P.g.beginPath(); P.g.moveTo(P.X(f0), P.Y(0)); P.g.lineTo(P.X(25), P.Y(0.41357 * 25 - S.w)); P.g.stroke();
            const fx = f14(); P.g.fillStyle = col; P.g.beginPath(); P.g.arc(P.X(Math.min(25, fx)), P.Y(Math.max(0, 0.41357 * fx - S.w)), 5, 0, 7); P.g.fill();
            H.text(P.g, 'f₀', P.X(f0), P.Y(0) + 10, { s: 11, c: '#fca5a5', dir: 'ltr' }); H.text(P.g, '−w', P.X(0) + 14, P.Y(-S.w), { s: 11, c: '#fca5a5', dir: 'ltr' });
            H.text(P.g, 'الميل = h', P.X(19), P.Y(2), { s: 11, c: '#facc15' });
          } else {
            const P = H.plot(G, { x0: 0, x1: 100, y0: 0, y1: ISCALE * 110, xl: 'الشدة %', yl: 'I sat (µA)', xt: [25, 50, 75] });
            const on = e > S.w; P.g.strokeStyle = '#4ade80'; P.g.lineWidth = 2.5; P.g.beginPath(); P.g.moveTo(P.X(0), P.Y(0)); P.g.lineTo(P.X(100), P.Y(on ? ISCALE * 100 : 0)); P.g.stroke();
            P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.I), P.Y(on ? ISCALE * S.I : 0), 5, 0, 7); P.g.fill();
          }
        },
      };
    },
  });
})();
// Semiconductor crystal: covalent bonds break thermally (rate ∝ exp(-Eg/2kT)) creating an electron–hole pair.
// Free electrons random-walk and drift against E; holes move when a neighbouring bond electron jumps into them (biased along E).
// An electron meeting a hole may recombine. Doping: Sb (5 valence e) gives a weakly bound free electron; B (3) gives a hole.
(function () {
  const H = PHYS.H;
  PHYS.register('semi', {
    title: 'محاكي شبه الموصل: الأواصر والإلكترونات والفجوات', sub: 'سخّن البلورة، طعّمها، ووصّلها ببطارية وراقب التوصيل',
    modes: [['pure', 'سليكون نقي'], ['n', 'نوع n (أنتيمون Sb)'], ['p', 'نوع p (بورون B)']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      const NX = 9, NY = 5;
      const S = { T: pre.T ?? (mode === 'pure' ? 300 : 150), V: pre.V ?? 0 };
      const atoms = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) atoms.push({ i, j, kind: 'Si', ion: false });
      const A = (i, j) => atoms[j * NX + i];
      const dop = mode === 'n' ? 'Sb' : mode === 'p' ? 'B' : null;
      if (dop) [[2, 1], [6, 1], [4, 3], [1, 3], [7, 3]].forEach(([i, j]) => A(i, j).kind = dop);
      const bonds = [];
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { if (i < NX - 1) bonds.push({ a: A(i, j), b: A(i + 1, j), n: 2 }); if (j < NY - 1) bonds.push({ a: A(i, j), b: A(i, j + 1), n: 2 }); }
      const adj = new Map(); atoms.forEach(a => adj.set(a, [])); bonds.forEach(b => { adj.get(b.a).push(b); adj.get(b.b).push(b); });
      const free = [], fx = []; let cnt = 0, tAcc = 0, Ishow = 0;
      const bound5 = new Set(), bound3 = new Set();
      if (dop === 'Sb') atoms.filter(a => a.kind === 'Sb').forEach(a => bound5.add(a));
      if (dop === 'B') atoms.filter(a => a.kind === 'B').forEach(a => { adj.get(a)[0].n = 1; bound3.add(adj.get(a)[0]); });

      ui.note(mode === 'pure' ? 'بلورة <b>سليكون نقية</b>: كل ذرة تشارك جيرانها الأربعة بأواصر تساهمية، في كل آصرة إلكترونان.'
        : mode === 'n' ? 'ذرات <b>أنتيمون Sb</b> خماسية التكافؤ: أربعة إلكترونات تكوّن الأواصر، و<b>الخامس</b> مرتبط بضعف فيتحرر بطاقة صغيرة جداً.'
        : 'ذرات <b>بورون B</b> ثلاثية التكافؤ: تنقصها آصرة واحدة فتتكوّن <b>فجوة</b> تقبل إلكتروناً من الجوار.');
      const sT = ui.slider('درجة الحرارة', 0, 600, 5, S.T, v => v + ' K', v => S.T = v);
      ui.slider('فرق جهد البطارية', 0, 12, 0.5, S.V, v => v + ' V', v => S.V = v);
      const r = ui.row();
      ui.button(r, '❄ صفر مطلق', '', () => { sT.set(0); });
      ui.button(r, '🔥 تسخين قوي', 'warn', () => { sT.set(550); });
      const M = ui.meters([['e', 'إلكترونات حرة'], ['h', 'فجوات'], ['I', 'التيار (شحنات/ثانية)', 1]]);
      const G = ui.graph(); const hist = [];

      let geo;
      function layout(w, h) {
        const a = Math.min(w * 0.7 / (NX + 0.6), (h - 200) / (NY + 0.6));
        geo = { a, ox: (w * 0.72 - a * (NX - 1)) / 2 + 6, oy: 80 + a * 0.3 };
      }
      const P = at => [geo.ox + at.i * geo.a, geo.oy + at.j * geo.a];
      const mid = b => { const [x1, y1] = P(b.a), [x2, y2] = P(b.b); return [(x1 + x2) / 2, (y1 + y2) / 2]; };
      const k = 8.617e-5, Eg = 1.1;
      const breakRate = () => S.T <= 0 ? 0 : 300 * Math.exp(-0.5 / (2 * k * S.T)); // per bond per second (time-scaled)
      const newFree = (x, y) => free.push({ x, y, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40 });
      const holes = () => bonds.filter(b => b.n === 1);
      function caption() {
        const ne = free.length, nh = holes().length;
        if (S.T === 0 && mode === 'pure') return 'عند <b>الصفر المطلق</b> جميع الأواصر سليمة ولا يوجد أي إلكترون حر: السليكون النقي <b>عازل</b> تماماً، ولا يمر تيار مهما كان الجهد.';
        if (mode === 'pure') return `ارتفاع الحرارة <b>يكسر بعض الأواصر</b>: كل آصرة مكسورة تعطي <b>إلكتروناً حراً</b> (أزرق) و<b>فجوة</b> (دائرة حمراء) معاً، فعددهما متساوٍ. ${S.V > 0 ? 'البطارية تسحب الإلكترونات نحو القطب الموجب وتنتقل الفجوات نحو السالب، فيمر <b>تيار</b> يزداد بزيادة الحرارة.' : 'صِل البطارية (حرّك فرق الجهد) لترى التيار.'}`;
        if (mode === 'n') return `كل ذرة Sb تعطي <b>إلكتروناً حراً</b> وتصبح <b>أيوناً موجباً ثابتاً</b> (Sb⁺) لا يتحرك. الإلكترونات هنا <b>حاملات أغلبية</b> (${ne})، والفجوات الناتجة من كسر الأواصر <b>حاملات أقلية</b> (${nh}).`;
        return `كل ذرة B تأخذ إلكتروناً من آصرة مجاورة فتصبح <b>أيوناً سالباً ثابتاً</b> (B⁻) وتبتعد <b>الفجوة</b>. الفجوات <b>حاملات أغلبية</b> (${nh})، والإلكترونات الحرة <b>حاملات أقلية</b> (${ne}). الفجوة تنتقل عندما يقفز إليها إلكترون من آصرة مجاورة (السهم).`;
      }
      let hopAcc = 0;
      return {
        step(dt) {
          if (!geo) return;
          const a = geo.a, rt = breakRate();
          for (const b of bonds) if (b.n === 2 && Math.random() < rt * dt) { b.n = 1; const [mx, my] = mid(b); newFree(mx, my); fx.push({ x: mx, y: my, t: 0, c: '#38bdf8' }); }
          for (const at of [...bound5]) { if (S.T > 30 && Math.random() < dt * 4 * Math.exp(-0.045 / (k * S.T))) { bound5.delete(at); at.ion = true; const [x, y] = P(at); newFree(x + a * .2, y - a * .2); } }
          const vth = 25 + S.T * 0.22, drift = S.V * 7;
          const xl = geo.ox - a * .45, xr = geo.ox + a * (NX - 1) + a * .45, yt = geo.oy - a * .4, yb = geo.oy + a * (NY - 1) + a * .4;
          for (const e of free) {
            e.vx += (Math.random() - .5) * vth * 8 * dt; e.vy += (Math.random() - .5) * vth * 8 * dt;
            const sp = Math.hypot(e.vx, e.vy); if (sp > vth) { e.vx *= vth / sp; e.vy *= vth / sp; }
            e.x += (e.vx - drift) * dt; e.y += e.vy * dt;
            if (e.y < yt) { e.y = yt; e.vy = Math.abs(e.vy); } if (e.y > yb) { e.y = yb; e.vy = -Math.abs(e.vy); }
            if (e.x < xl) { if (S.V > 0) { cnt++; e.x = xr - 1; } else { e.x = xl; e.vx = Math.abs(e.vx); } }
            if (e.x > xr) { e.x = xr; e.vx = -Math.abs(e.vx); }
          }
          // hole hopping
          hopAcc += dt * (1.5 + S.T / 80 + S.V * 0.4);
          while (hopAcc > 1) {
            hopAcc--;
            for (const b of holes()) {
              if (Math.random() > 0.55) continue;
              if (bound3.has(b) && Math.random() > Math.min(1, S.T / 200)) continue; // acceptor hole stays bound at very low T
              const nb = [...adj.get(b.a), ...adj.get(b.b)].filter(c => c !== b && c.n === 2); if (!nb.length) continue;
              const mx = mid(b)[0];
              let pick = nb[Math.floor(Math.random() * nb.length)];
              if (S.V > 0 && Math.random() < Math.min(0.85, S.V / 9)) { const right = nb.filter(c => mid(c)[0] > mx + 1); if (right.length) pick = right[Math.floor(Math.random() * right.length)]; }
              b.n = 2; pick.n = 1; if (bound3.has(b)) { bound3.delete(b); [b.a, b.b].forEach(x => { if (x.kind === 'B') x.ion = true; }); }
              fx.push({ x: mid(b)[0], y: mid(b)[1], t: 0.15, from: mid(pick) });
              // hole reaching the right (−) edge is filled from the wire; the (+) terminal pulls an electron from the left edge
              if (S.V > 0 && pick.a.i === NX - 1 && pick.b.i === NX - 1) {
                cnt++; pick.n = 2; const L = bonds.filter(c => c.n === 2 && c.a.i === 0 && c.b.i === 0); if (L.length) L[Math.floor(Math.random() * L.length)].n = 1;
              }
            }
          }
          // recombination
          const hs = holes();
          for (let i = free.length - 1; i >= 0; i--) {
            const e = free[i];
            for (const b of hs) { if (b.n !== 1) continue; const [mx, my] = mid(b); if (Math.hypot(mx - e.x, my - e.y) < a * 0.15 && Math.random() < 0.3) { b.n = 2; free.splice(i, 1); fx.push({ x: mx, y: my, t: 0, c: '#facc15' }); break; } }
          }
          for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > .6) fx.splice(i, 1); }
          tAcc += dt; if (tAcc > 0.5) { Ishow = Ishow * .6 + (cnt / tAcc) * .4; cnt = 0; tAcc = 0; hist.push(Ishow); if (hist.length > 120) hist.shift(); }
        },
        draw(g, w, h) {
          layout(w, h); g.clearRect(0, 0, w, h);
          const { a } = geo;
          const xl = geo.ox - a * .6, xr = geo.ox + a * (NX - 1) + a * .6, yt = geo.oy - a * .5, yb = geo.oy + a * (NY - 1) + a * .5;
          if (S.V > 0) {
            g.fillStyle = '#b91c1c'; g.fillRect(xl - 8, yt, 8, yb - yt); g.fillStyle = '#1d4ed8'; g.fillRect(xr, yt, 8, yb - yt);
            H.text(g, '+', xl - 4, yt - 14, { s: 20, c: '#f87171' }); H.text(g, '−', xr + 4, yt - 14, { s: 20, c: '#60a5fa' });
            H.arrow(g, (xl + xr) / 2 - 70, yb + 24, (xl + xr) / 2 + 70, yb + 24, '#fde68a', 2); H.text(g, 'المجال الكهربائي E', (xl + xr) / 2, yb + 42, { s: 12, c: '#fde68a' });
            H.arrow(g, xl + 110, yb + 24, xl + 40, yb + 24, '#7dd3fc', 2); H.text(g, 'الإلكترونات', xl + 75, yb + 40, { s: 12, c: '#7dd3fc' });
            H.arrow(g, xr - 110, yb + 24, xr - 40, yb + 24, '#fca5a5', 2); H.text(g, 'الفجوات', xr - 75, yb + 40, { s: 12, c: '#fca5a5' });
          }
          H.text(g, `T = ${S.T} K`, xl + 40, yt - 16, { s: 14, c: S.T > 350 ? '#fb923c' : '#93c5fd', dir: 'ltr' });
          for (const b of bonds) {
            const [x1, y1] = P(b.a), [x2, y2] = P(b.b), hz = y1 === y2, off = a * 0.07;
            g.strokeStyle = 'rgba(160,180,240,.4)'; g.lineWidth = 2; g.beginPath();
            if (hz) { g.moveTo(x1, y1 - off); g.lineTo(x2, y2 - off); g.moveTo(x1, y1 + off); g.lineTo(x2, y2 + off); }
            else { g.moveTo(x1 - off, y1); g.lineTo(x2 - off, y2); g.moveTo(x1 + off, y1); g.lineTo(x2 + off, y2); }
            g.stroke();
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = a * 0.09;
            const pts = hz ? [[mx - d, my], [mx + d, my]] : [[mx, my - d], [mx, my + d]];
            pts.forEach((p, k2) => {
              if (k2 === 1 && b.n === 1) { g.beginPath(); g.arc(p[0], p[1], a * 0.095, 0, 7); g.fillStyle = 'rgba(248,113,113,.25)'; g.fill(); g.strokeStyle = '#f87171'; g.lineWidth = 2.2; g.stroke(); H.text(g, '+', p[0], p[1], { s: a * 0.13, c: '#fca5a5' }); return; }
              g.beginPath(); g.arc(p[0], p[1], a * 0.05, 0, 7); g.fillStyle = '#93c5fd'; g.fill();
            });
          }
          for (const at of atoms) {
            const [x, y] = P(at), R = a * 0.2;
            const col = at.kind === 'Sb' ? '#15803d' : at.kind === 'B' ? '#c2410c' : '#475569';
            g.beginPath(); g.arc(x, y, R, 0, 7); g.fillStyle = col; g.fill(); g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.5; g.stroke();
            H.text(g, at.kind, x, y - 1, { s: R * 0.75, c: '#fff', dir: 'ltr' });
            if (at.ion) { g.beginPath(); g.arc(x + R * .95, y - R * .95, R * .42, 0, 7); g.fillStyle = at.kind === 'Sb' ? '#dc2626' : '#2563eb'; g.fill(); H.text(g, at.kind === 'Sb' ? '+' : '−', x + R * .95, y - R * .97, { s: R * .7, c: '#fff' }); }
            if (bound5.has(at)) { g.beginPath(); g.arc(x, y, a * .3, 0, 7); g.strokeStyle = 'rgba(56,189,248,.45)'; g.setLineDash([3, 3]); g.stroke(); g.setLineDash([]); const t = performance.now() / 400; g.beginPath(); g.arc(x + a * .3 * Math.cos(t), y + a * .3 * Math.sin(t), a * 0.06, 0, 7); g.fillStyle = '#38bdf8'; g.fill(); }
          }
          for (const e of free) { g.beginPath(); g.arc(e.x, e.y, a * 0.07, 0, 7); g.fillStyle = '#38bdf8'; g.shadowColor = '#38bdf8'; g.shadowBlur = 10; g.fill(); g.shadowBlur = 0; H.text(g, '−', e.x, e.y - .5, { s: a * .1, c: '#012' }); }
          for (const f of fx) {
            if (f.from) { H.arrow(g, f.from[0], f.from[1], f.x, f.y, `rgba(147,197,253,${Math.max(0, .9 - f.t * 1.4)})`, 1.6, 6); continue; }
            g.beginPath(); g.arc(f.x, f.y, 4 + f.t * 25, 0, 7); g.strokeStyle = f.c; g.globalAlpha = Math.max(0, 1 - f.t / .6); g.lineWidth = 2; g.stroke(); g.globalAlpha = 1;
          }
          // band diagram
          const bx = w * 0.77, bw = w * 0.19, cb = 90, vb = 300;
          H.text(g, 'مخطط حزم الطاقة', bx + bw / 2, cb - 22, { s: 13, c: '#c7d2fe' });
          g.fillStyle = 'rgba(59,130,246,.2)'; g.fillRect(bx, cb, bw, 56); g.fillStyle = 'rgba(239,68,68,.2)'; g.fillRect(bx, vb, bw, 56);
          H.text(g, 'حزمة التوصيل', bx + bw / 2, cb + 68, { s: 11, c: '#93c5fd' }); H.text(g, 'حزمة التكافؤ', bx + bw / 2, vb + 68, { s: 11, c: '#fca5a5' });
          H.text(g, 'ثغرة الطاقة المحظورة', bx + bw / 2, (cb + 56 + vb) / 2 + 10, { s: 11, c: '#94a3b8' });
          if (mode === 'n') { g.setLineDash([4, 3]); g.strokeStyle = '#4ade80'; g.beginPath(); g.moveTo(bx + 6, cb + 88); g.lineTo(bx + bw - 6, cb + 88); g.stroke(); g.setLineDash([]); H.text(g, 'مستوى المانح', bx + bw / 2, cb + 100, { s: 10, c: '#4ade80' }); }
          if (mode === 'p') { g.setLineDash([4, 3]); g.strokeStyle = '#fb923c'; g.beginPath(); g.moveTo(bx + 6, vb - 18); g.lineTo(bx + bw - 6, vb - 18); g.stroke(); g.setLineDash([]); H.text(g, 'مستوى المستقبِل', bx + bw / 2, vb - 30, { s: 10, c: '#fb923c' }); }
          const ne = free.length, nh = holes().length;
          for (let i = 0; i < Math.min(48, ne); i++) { g.beginPath(); g.arc(bx + 9 + (i % 12) * (bw - 18) / 11, cb + 12 + Math.floor(i / 12) * 11, 4, 0, 7); g.fillStyle = '#38bdf8'; g.fill(); }
          for (let i = 0; i < Math.min(48, nh); i++) { g.beginPath(); g.arc(bx + 9 + (i % 12) * (bw - 18) / 11, vb + 12 + Math.floor(i / 12) * 11, 4, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 1.8; g.stroke(); }
          M.e.textContent = ne; M.h.textContent = nh; M.I.textContent = Ishow.toFixed(1);
          api.cap(caption());
          const Pp = H.plot(G, { x0: 0, x1: 120, y0: 0, y1: Math.max(4, ...hist) * 1.15, xl: 'الزمن', yl: 'التيار' });
          Pp.g.strokeStyle = '#4ade80'; Pp.g.lineWidth = 2; Pp.g.beginPath(); hist.forEach((v, i) => i ? Pp.g.lineTo(Pp.X(i), Pp.Y(v)) : Pp.g.moveTo(Pp.X(i), Pp.Y(v))); Pp.g.stroke();
        },
      };
    },
  });
})();
// pn junction, particle model. Holes (p side) and electrons (n side) random-walk (diffusion) and drift in the field E(x).
// E(x) is computed every step from the actual net charge (Gauss's law, 1-D bins): fixed acceptor ions (−) and donor ions (+)
// that are no longer neutralised by their carriers create the depletion field that stops further diffusion.
// Bias adds a field across the junction; contacts re-inject majority carriers (that is the circuit current).
// Above the breakdown voltage the strong field breaks bonds in the depletion region (avalanche) -> large reverse current.
(function () {
  const H = PHYS.H;
  const NB = 60;              // bins along x
  const D = 0.012;            // diffusion coefficient (box widths² / s)
  const MU = 6.0;             // mobility
  const KAP = 0.012;          // field per uncovered charge (Gauss)
  const VBD = 8;
  let B0 = 0.016;              // equilibrium barrier in model units (calibrated)              // reverse breakdown voltage (display volts)
  PHYS.register('diode', {
    title: 'محاكي الثنائي البلوري pn', sub: 'كوّن منطقة الاستنزاف، ثم انحز الثنائي أمامياً وعكسياً حتى الانهيار',
    modes: [['form', 'تكوّن منطقة الاستنزاف'], ['bias', 'الانحياز ومنحنى I-V والانهيار']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      const S = { joined: mode !== 'form' || !!pre.joined, V: pre.V ?? 0, sweep: false };
      const NI = 9, NJ = 8; // ions grid per side
      const ions = [], car = [], fx = [];
      for (let side = 0; side < 2; side++) for (let i = 0; i < NI; i++) for (let j = 0; j < NJ; j++) {
        const x = side === 0 ? 0.03 + i * 0.47 / NI + 0.47 / NI / 2 : 0.5 + i * 0.47 / NI + 0.47 / NI / 2, y = 0.06 + j * 0.88 / (NJ - 1);
        ions.push({ x, y, q: side === 0 ? -1 : +1 });
        car.push({ x: x + (Math.random() - .5) * .03, y: y + (Math.random() - .5) * .05, q: side === 0 ? +1 : -1 });
      }
      const NOM = NI * NJ;
      let inj = 0, ext = 0, tAcc = 0, Ishow = 0, pts = [], Eb = new Float64Array(NB), Vx = new Float64Array(NB + 1), wDep = 0, barrier = 0;
      let lastSweep = 0;

      if (mode === 'form') {
        ui.note('قبل الوصل: البلورة <b>p</b> فيها فجوات (+) وأيونات سالبة ثابتة، والبلورة <b>n</b> فيها إلكترونات (−) وأيونات موجبة ثابتة. كل منهما متعادلة كهربائياً.');
        const r = ui.row();
        const bJ = ui.button(r, '🔗 اجمع البلورتين', 'go', () => { S.joined = true; bJ.disabled = true; bJ.textContent = '✔ تم الوصل'; });
        if (S.joined) { bJ.disabled = true; bJ.textContent = '✔ تم الوصل'; }
        ui.button(r, '⏩ سرّع', '', () => { for (let k = 0; k < 400; k++) stepPhys(0.02); });
      } else {
        ui.note('صِل القطب <b>الموجب</b> بالبلورة p للانحياز <b>الأمامي</b> (V موجب)، أو اعكس البطارية للانحياز <b>العكسي</b> (V سالب). جهد الانهيار هنا ' + VBD + ' V.');
      }
      const sV = mode === 'bias' ? ui.slider('فولطية الانحياز (p نسبة إلى n)', -11, 1.2, 0.05, S.V, v => (v > 0 ? '+' : '') + v.toFixed(2) + ' V', v => S.V = v) : null;
      if (sV) { const r = ui.row(); ui.button(r, '▶ ارسم المنحنى تلقائياً', 'gold', () => { pts = []; S.sweep = true; sV.set(-10.5); }); ui.button(r, '🧹 امسح النقاط', '', () => { pts = []; }); }
      const M = ui.meters(mode === 'bias' ? [['I', 'التيار (mA)'], ['V', 'فولطية الانحياز (V)'], ['W', 'عرض منطقة الاستنزاف'], ['B', 'حاجز الجهد (V)']] : [['W', 'عرض منطقة الاستنزاف'], ['B', 'حاجز الجهد (V)'], ['n', 'إلكترونات عبرت إلى p'], ['p', 'فجوات عبرت إلى n']]);
      const G = ui.graph();

      function field() {
        const rho = new Float64Array(NB);
        for (const o of ions) rho[Math.min(NB - 1, Math.floor(o.x * NB))] += o.q;
        for (const c of car) rho[Math.min(NB - 1, Math.max(0, Math.floor(c.x * NB)))] += c.q;
        let acc = 0, mean = 0; for (let i = 0; i < NB; i++) { acc += rho[i]; Eb[i] = KAP * (acc - rho[i] / 2); mean += Eb[i] / NB; }
        if (mode === 'bias') { // contacts fix the total potential drop: Δ = B0 − V (Poisson with Dirichlet boundaries)
          const drop = B0 - S.V * B0 / 0.7, E0 = -drop - mean; for (let i = 0; i < NB; i++) Eb[i] += E0;
        }
        // potential (barrier), V = −∫E dx
        Vx[0] = 0; for (let i = 0; i < NB; i++) Vx[i + 1] = Vx[i] - Eb[i] / NB;
      }
      const gauss = x => Math.exp(-((x - 0.5) ** 2) / (2 * 0.06 ** 2));
      const Ebias = x => S.V * (0.62 * gauss(x) + 0.05); // bias field along +x (p→n) for V>0
      function stepPhys(dt) {
        field();
        const sd = Math.sqrt(2 * D * dt);
        for (let k = car.length - 1; k >= 0; k--) {
          const c = car[k];
          const b = Math.min(NB - 1, Math.max(0, Math.floor(c.x * NB)));
          const E = S.joined ? Eb[b] : 0;
          c.x += c.q * MU * E * dt + sd * (Math.random() * 2 - 1) * 1.73;
          c.y += sd * (Math.random() * 2 - 1) * 1.73;
          if (c.y < 0.02) c.y = 0.04 - c.y; if (c.y > 0.98) c.y = 1.96 - c.y;
          if (!S.joined) { if (c.q > 0 && c.x > 0.49) c.x = 0.98 - c.x; if (c.q < 0 && c.x < 0.51) c.x = 1.02 - c.x; }
          if (c.x < 0.01) { if (mode === 'bias') { car.splice(k, 1); if (c.q > 0) ext++; else inj++; continue; } c.x = 0.02 - c.x; }
          if (c.x > 0.99) { if (mode === 'bias') { car.splice(k, 1); if (c.q < 0) ext++; else inj++; continue; } c.x = 1.98 - c.x; }
        }
        // recombination (electron meets hole)
        const hs = car.filter(c => c.q > 0), es = car.filter(c => c.q < 0), dead = new Set();
        for (const e of es) for (const h of hs) { if (dead.has(h)) continue; if (Math.abs(e.x - h.x) < 0.018 && Math.abs(e.y - h.y) < 0.035 && Math.random() < 0.5) { dead.add(e); dead.add(h); fx.push({ x: (e.x + h.x) / 2, y: (e.y + h.y) / 2, t: 0, c: '#facc15' }); break; } }
        if (dead.size) for (let k = car.length - 1; k >= 0; k--) if (dead.has(car[k])) car.splice(k, 1);
        if (mode === 'bias') {
          // contacts re-supply majority carriers to keep the neutral regions neutral
          const zone = 0.12;
          const hL = car.filter(c => c.q > 0 && c.x < zone).length, eR = car.filter(c => c.q < 0 && c.x > 1 - zone).length;
          const nomZ = NOM * zone / 0.47;
          for (let k = 0; k < Math.min(3, nomZ - 1 - hL); k++) { car.push({ x: 0.012, y: 0.05 + Math.random() * .9, q: +1 }); inj++; }
          for (let k = 0; k < Math.min(3, nomZ - 1 - eR); k++) { car.push({ x: 0.988, y: 0.05 + Math.random() * .9, q: -1 }); inj++; }
          // breakdown: strong reverse field breaks covalent bonds in the depletion region (avalanche)
          if (S.V < -VBD) {
            const rate = Math.min(70, 5 * Math.exp((-S.V - VBD) * 1.8));
            let n = rate * dt; while (n > 0) { if (Math.random() < n) { const x = 0.5 + (Math.random() - .5) * Math.max(0.08, wDep) * .8, y = .05 + Math.random() * .9; car.push({ x, y, q: +1 }, { x: x + .005, y, q: -1 }); fx.push({ x, y, t: 0, c: '#f97316', big: 1 }); } n--; }
          }
          // thermal generation: tiny reverse (leakage) current
          if (Math.random() < dt * 0.25) { const x = 0.5 + (Math.random() - .5) * Math.max(0.06, wDep), y = .05 + Math.random() * .9; car.push({ x, y, q: +1 }, { x: x + .004, y, q: -1 }); fx.push({ x, y, t: 0, c: '#38bdf8' }); }
        }
      }
      function measure() {
        // depletion width: region around the junction where carrier density < 35 % of nominal
        const n = new Float64Array(NB); for (const c of car) { const b = Math.min(NB - 1, Math.max(0, Math.floor(c.x * NB))); n[b]++; }
        const nomBin = NOM / (0.47 * NB), sm = i => (n[Math.max(0, i - 1)] + n[i] + n[Math.min(NB - 1, i + 1)]) / 3, th = nomBin * 0.4;
        let L = 30, R = 29; while (L > 2 && sm(L - 1) < th) L--; while (R < NB - 3 && sm(R + 1) < th) R++;
        wDep = Math.max(0, (R - L + 1) / NB); depL = L / NB; depR = (R + 1) / NB;
        let a = 0, na = 0, c = 0, nc = 0; for (let i = 3; i < NB * 0.3; i++) { a += Vx[i]; na++; } for (let i = Math.ceil(NB * 0.7); i < NB - 2; i++) { c += Vx[i]; nc++; }
        const bNow = Math.abs(c / nc - a / na); barrier = barrier ? barrier * 0.9 + bNow * 0.1 : bNow;
      }
      let depL = .5, depR = .5; if (location.protocol === 'file:') window.__dbg = { car, Eb, Vx, S, get I() { return Ishow * 0.5; }, get w() { return wDep; }, get b() { return toV(barrier); }, get raw() { return barrier; }, setV(v) { if (sV) sV.set(v); } };
      const BSCALE = 0.7 / B0; // calibrates the simulated barrier to ≈0.7 V for silicon at zero bias
      const toV = b => b * BSCALE;

      function caption() {
        if (mode === 'form') {
          if (!S.joined) return 'اضغط <b>اجمع البلورتين</b> وراقب ما يحدث عند الملتقى.';
          if (wDep < 0.06) return 'بعد الوصل مباشرة: الإلكترونات <b>تنتشر</b> من n إلى p (حيث تركيزها قليل)، والفجوات تنتشر من p إلى n، فتلتقي و<b>تتحد</b> (ومضات صفراء).';
          return `كل اتحاد يترك خلفه <b>أيونات ثابتة غير متعادلة</b>: موجبة في n وسالبة في p. هذه الأيونات تولد <b>مجالاً كهربائياً</b> من n إلى p يمنع انتشار المزيد، فتستقر <b>منطقة الاستنزاف</b> الخالية من الحاملات و<b>حاجز جهد</b> ≈ ${toV(barrier).toFixed(2)} V.`;
        }
        if (S.V < -VBD) return `<b>الانهيار</b>: الفولطية العكسية (${(-S.V).toFixed(1)} V) أكبر من جهد الانهيار (${VBD} V). المجال الشديد في منطقة الاستنزاف <b>يكسر الأواصر</b> (ومضات برتقالية) فتتولد أزواج إلكترون–فجوة يجرفها المجال، فيقفز <b>التيار العكسي</b> بشدة.`;
        if (S.V < -0.1) return `<b>انحياز عكسي</b>: القطب الموجب على n يسحب الإلكترونات بعيداً عن الملتقى، والسالب على p يسحب الفجوات، فت<b>تسع منطقة الاستنزاف</b> ويرتفع الحاجز، ولا يمر إلا <b>تيار صغير جداً</b> من حاملات الأقلية المتولدة حرارياً.`;
        if (S.V > 0.45) return `<b>انحياز أمامي</b> أكبر من حاجز الجهد تقريباً: <b>تضيق منطقة الاستنزاف</b> وينخفض الحاجز، فتعبر الإلكترونات والفجوات الملتقى وتتحد، والمصدر يعوّضها باستمرار: <b>تيار أمامي كبير</b> يزداد بسرعة مع الفولطية.`;
        if (S.V > 0.05) return 'انحياز أمامي صغير: الحاجز ينخفض قليلاً، فيبدأ تيار صغير. زد الفولطية لتتجاوز حاجز الجهد (≈ 0.7 V للسليكون).';
        return 'بلا انحياز: منطقة الاستنزاف والحاجز في حالة اتزان، ولا يمر تيار.';
      }
      let geo;
      return {
        step(dt) {
          const n = Math.max(1, Math.round(dt / 0.01)); for (let i = 0; i < n; i++) stepPhys(dt / n);
          if (S.sweep && sV) { lastSweep += dt; if (lastSweep > 0.25) { lastSweep = 0; const nv = S.V + (S.V < -VBD - 1.5 ? 0.25 : S.V < -0.5 ? 0.5 : 0.08); if (nv > 1.15) S.sweep = false; else sV.set(+nv.toFixed(2)); } }
          measure();
          for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > .6) fx.splice(i, 1); }
          tAcc += dt;
          if (tAcc > 0.4) {
            const I = (inj - ext) / tAcc / 2; inj = 0; ext = 0;
            const sgn = S.V >= 0 ? 1 : -1;
            Ishow = Ishow * 0.55 + I * 0.45; tAcc = 0;
            if (mode === 'bias') { pts.push([S.V, Ishow * 0.5]); if (pts.length > 400) pts.shift(); }
          }
        },
        draw(g, w, h) {
          g.clearRect(0, 0, w, h);
          const bw = Math.min(w * 0.82, 980), bh = Math.min(h * 0.42, 300), x0 = (w - bw) / 2, y0 = 70;
          const X = x => x0 + x * bw, Y = y => y0 + y * bh;
          const gap = S.joined ? 0 : 26;
          const Xs = (x) => X(x) + (x < 0.5 ? -gap : gap);
          g.fillStyle = 'rgba(244,114,182,.10)'; g.fillRect(X(0) - gap, y0, bw / 2, bh); g.fillStyle = 'rgba(96,165,250,.10)'; g.fillRect(X(.5) + gap, y0, bw / 2, bh);
          g.strokeStyle = '#64748b'; g.lineWidth = 2; g.strokeRect(X(0) - gap, y0, bw / 2, bh); g.strokeRect(X(.5) + gap, y0, bw / 2, bh);
          H.text(g, 'p', X(.25) - gap, y0 - 18, { s: 20, c: '#f9a8d4' }); H.text(g, 'n', X(.75) + gap, y0 - 18, { s: 20, c: '#93c5fd' });
          // depletion shading
          if (S.joined && wDep > 0.02) {
            g.fillStyle = 'rgba(250,204,21,.10)'; g.fillRect(X(depL), y0, (depR - depL) * bw, bh);
            g.setLineDash([5, 4]); g.strokeStyle = 'rgba(250,204,21,.7)'; g.strokeRect(X(depL), y0, (depR - depL) * bw, bh); g.setLineDash([]);
            H.text(g, 'منطقة الاستنزاف', X((depL + depR) / 2), y0 + bh + 16, { s: 13, c: '#facc15' });
            if (wDep > 0.05) H.arrow(g, X(depR) - 6, y0 - 8, X(depL) + 6, y0 - 8, '#fde68a', 2); if (wDep > 0.05) H.text(g, 'E', X((depL + depR) / 2), y0 - 20, { s: 13, c: '#fde68a', dir: 'ltr' });
          }
          // fixed ions
          for (const o of ions) {
            const x = Xs(o.x), y = Y(o.y); g.fillStyle = o.q < 0 ? 'rgba(59,130,246,.55)' : 'rgba(239,68,68,.55)'; g.fillRect(x - 7, y - 7, 14, 14);
            H.text(g, o.q < 0 ? '−' : '+', x, y, { s: 13, c: '#fff' });
          }
          // carriers
          for (const c of car) {
            const x = Xs(c.x), y = Y(c.y);
            if (c.q > 0) { g.beginPath(); g.arc(x + 9, y - 9, 6, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 2.2; g.stroke(); H.text(g, '+', x + 9, y - 9.5, { s: 10, c: '#fca5a5' }); }
            else { g.beginPath(); g.arc(x + 9, y - 9, 5.5, 0, 7); g.fillStyle = '#38bdf8'; g.fill(); H.text(g, '−', x + 9, y - 9.5, { s: 10, c: '#012' }); }
          }
          for (const f of fx) { g.beginPath(); g.arc(Xs(f.x), Y(f.y), 3 + f.t * (f.big ? 40 : 22), 0, 7); g.strokeStyle = f.c; g.globalAlpha = Math.max(0, 1 - f.t / .6); g.lineWidth = f.big ? 3 : 2; g.stroke(); g.globalAlpha = 1; }
          // circuit (bias mode)
          if (mode === 'bias') {
            const yb = Math.min(h - 120, y0 + bh + 110), xl = X(0) - 30, xr = X(1) + 30, cx = (xl + xr) / 2;
            g.fillStyle = '#94a3b8'; g.fillRect(X(0) - 12, y0, 10, bh); g.fillRect(X(1) + 2, y0, 10, bh);
            g.strokeStyle = '#a5b4fc'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(0) - 7, y0 + bh / 2); g.lineTo(xl, y0 + bh / 2); g.lineTo(xl, yb); g.lineTo(cx - 40, yb); g.moveTo(cx + 40, yb); g.lineTo(xr, yb); g.lineTo(xr, y0 + bh / 2); g.lineTo(X(1) + 7, y0 + bh / 2); g.stroke();
            const fwd = S.V >= 0; g.strokeStyle = '#fde68a'; g.lineWidth = 3; const lx = fwd ? cx - 8 : cx + 8, sx = fwd ? cx + 8 : cx - 8; g.beginPath(); g.moveTo(lx, yb - 18); g.lineTo(lx, yb + 18); g.moveTo(sx, yb - 10); g.lineTo(sx, yb + 10); g.stroke();
            // long plate (+) on the side connected to p when forward
            H.text(g, fwd ? '+' : '−', cx - 22, yb - 22, { s: 16, c: fwd ? '#f87171' : '#60a5fa' }); H.text(g, fwd ? '−' : '+', cx + 22, yb - 22, { s: 16, c: fwd ? '#60a5fa' : '#f87171' });
            H.text(g, fwd ? 'انحياز أمامي' : 'انحياز عكسي', cx, yb + 34, { s: 14, c: fwd ? '#86efac' : '#fca5a5' });
            // ammeter
            const ax = xl + (cx - xl) / 2; g.beginPath(); g.arc(ax, yb, 24, 0, 7); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = '#facc15'; g.lineWidth = 2.5; g.stroke(); H.text(g, 'mA', ax, yb + 1, { s: 12, c: '#facc15', dir: 'ltr' });
            H.text(g, (Ishow * 0.5).toFixed(2), ax, yb - 36, { s: 15, c: '#4ade80', dir: 'ltr' });
            // current arrows in wire when flowing
            if (Math.abs(Ishow) > 0.6) { const t = (performance.now() / 600) % 1; const dir = Ishow > 0 ? 1 : -1; for (let k = 0; k < 6; k++) { const u = (k / 6 + t * dir + 1) % 1; const xx = xl + u * (xr - xl); g.beginPath(); g.arc(xx, yb + (Math.abs(xx - cx) < 45 ? 999 : 0), 3, 0, 7); g.fillStyle = '#38bdf8'; g.fill(); } }
          }
          // meters
          if (mode === 'bias') { M.I.textContent = (Ishow * 0.5).toFixed(2); M.V.textContent = S.V.toFixed(2); M.W.textContent = (wDep * 100).toFixed(0) + ' %'; M.B.textContent = toV(barrier).toFixed(2); }
          else { M.W.textContent = (wDep * 100).toFixed(0) + ' %'; M.B.textContent = toV(barrier).toFixed(2); M.n.textContent = car.filter(c => c.q < 0 && c.x < .5).length; M.p.textContent = car.filter(c => c.q > 0 && c.x > .5).length; }
          api.cap(caption());
          if (mode === 'bias') {
            const P = H.plot(G, { x0: -11, x1: 1.5, y0: -36, y1: 12, xl: 'V', yl: 'I (mA)', xt: [-10, -8, -6, -4, -2] });
            P.g.fillStyle = '#4ade80'; for (const [v, i] of pts) { P.g.beginPath(); P.g.arc(P.X(v), P.Y(Math.max(-36, Math.min(12, i))), 2.2, 0, 7); P.g.fill(); }
            P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.V), P.Y(Math.max(-36, Math.min(12, Ishow * .5))), 5, 0, 7); P.g.fill();
            P.g.strokeStyle = 'rgba(248,113,113,.6)'; P.g.setLineDash([4, 3]); P.g.beginPath(); P.g.moveTo(P.X(-VBD), P.Y(-36)); P.g.lineTo(P.X(-VBD), P.Y(12)); P.g.stroke(); P.g.setLineDash([]);
            H.text(P.g, 'جهد الانهيار', P.X(-VBD) + 4, P.Y(-30), { s: 10, c: '#fca5a5', a: 'left' });
          } else {
            const mx = Math.max(.02, ...Vx.map(Math.abs)) * BSCALE;
            const P = H.plot(G, { x0: 0, x1: 1, y0: -0.2, y1: Math.max(0.9, mx * 1.2), xl: 'x', yl: 'الجهد (V)' });
            P.g.strokeStyle = '#facc15'; P.g.lineWidth = 2.5; P.g.beginPath(); for (let i = 0; i <= NB; i++) { const v = (Vx[i] - Vx[0]) * BSCALE; i ? P.g.lineTo(P.X(i / NB), P.Y(v)) : P.g.moveTo(P.X(0), P.Y(v)); } P.g.stroke();
            H.text(P.g, 'حاجز الجهد', P.X(.5), P.Y(Math.max(0.9, mx * 1.2)) + 10, { s: 11, c: '#facc15' });
          }
        },
      };
    },
  });
})();
// Capacitors (chapter 1). Real model: C = kε0A/d ; with battery connected ΔV fixed, isolated Q fixed; E = ΔV/d ; Ek = E/k ;
// energy PE = ½CΔV² ; breakdown when E > dielectric strength ; RC charging/discharging Q(t) = Q∞(1−e^(−t/RC)) ; series/parallel combos.
(function () {
  const H = PHYS.H, EPS = 8.85e-12;
  const MATS = [['air', 'هواء (k ≈ 1)', 1, 3e6, 'np'], ['paper', 'ورق مشمع (k = 3.7)', 3.7, 16e6, 'np'], ['glass', 'زجاج (k = 5.6)', 5.6, 14e6, 'np'],
    ['poly', 'بولي أثيلين (k = 2.3)', 2.3, 18e6, 'np'], ['mica', 'مايكا (k = 6)', 6, 150e6, 'np'], ['water', 'ماء نقي – قطبي (k = 80)', 80, 20e6, 'p']];
  const fmtC = c => c >= 1e-6 ? (c * 1e6).toFixed(2) + ' µF' : c >= 1e-9 ? (c * 1e9).toFixed(2) + ' nF' : (c * 1e12).toFixed(1) + ' pF';
  const fmtQ = q => Math.abs(q) >= 1e-6 ? (q * 1e6).toFixed(3) + ' µC' : Math.abs(q) >= 1e-9 ? (q * 1e9).toFixed(2) + ' nC' : (q * 1e12).toFixed(1) + ' pC';
  const fmtE = e => e >= 1e6 ? (e / 1e6).toFixed(2) + ' MV/m' : e >= 1e3 ? (e / 1e3).toFixed(1) + ' kV/m' : e.toFixed(0) + ' V/m';
  const fmtJ = u => u >= 1e-3 ? (u * 1e3).toFixed(3) + ' mJ' : u >= 1e-6 ? (u * 1e6).toFixed(3) + ' µJ' : (u * 1e9).toFixed(2) + ' nJ';

  // draws a capacitor (side view) with charges, field lines and optional dielectric; returns plate geometry
  function drawCap(g, cx, cy, hPl, gap, o) {
    const xL = cx - gap / 2, xR = cx + gap / 2;
    // dielectric slab
    if (o.ins > 0) {
      const yTop = cy - hPl / 2, hh = hPl * o.ins;
      g.fillStyle = o.mat[4] === 'p' ? 'rgba(56,189,248,.18)' : 'rgba(167,139,250,.22)'; g.fillRect(xL + 3, yTop, gap - 6, hh);
      g.strokeStyle = 'rgba(196,181,253,.6)'; g.strokeRect(xL + 3, yTop, gap - 6, hh);
      // molecules
      const nx = Math.max(1, Math.floor((gap - 10) / 28)), ny = Math.max(2, Math.floor(hh / 26));
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const x = xL + 8 + (i + .5) * (gap - 16) / nx, y = yTop + (j + .5) * hh / ny;
        const al = Math.min(1, o.Efrac), rnd = (Math.sin(i * 12.9898 + j * 78.233) * 43758.5453 % 1) * 6.283;
        g.save(); g.translate(x, y);
        if (o.mat[4] === 'p') {
          // polar molecule = permanent dipole: random orientation, rotates to line up with the field (− end toward the + plate)
          const ang = (rnd + Math.sin(o.t * 1.7 + i * 1.3 + j * 2.1) * 0.5) * (1 - al);
          g.rotate(ang);
          g.beginPath(); g.ellipse(0, 0, 10, 6, 0, Math.PI / 2, Math.PI * 1.5); g.fillStyle = 'rgba(96,165,250,.85)'; g.fill();
          g.beginPath(); g.ellipse(0, 0, 10, 6, 0, -Math.PI / 2, Math.PI / 2); g.fillStyle = 'rgba(248,113,113,.85)'; g.fill();
          g.fillStyle = '#fff'; g.font = '700 9px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('−', -5, 0); g.fillText('+', 5, 0);
        } else {
          // non-polar molecule: nucleus at the centre of its electron cloud; the field pulls them apart -> induced dipole
          const dx = 4.5 * al;
          g.beginPath(); g.ellipse(-dx, 0, 8 + 3 * al, 8 - 1.5 * al, 0, 0, 7); g.fillStyle = `rgba(96,165,250,${0.35 + 0.25 * al})`; g.fill(); g.strokeStyle = 'rgba(147,197,253,.7)'; g.lineWidth = 1; g.stroke();
          g.beginPath(); g.arc(dx * 0.8, 0, 3, 0, 7); g.fillStyle = '#f87171'; g.fill();
          if (al > 0.3) { g.fillStyle = '#fff'; g.font = '700 9px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('−', -dx - 7, 0); g.fillText('+', dx + 5, -6); }
        }
        g.restore();
      }
      if (o.Efrac > 0.05) { // induced surface charges
        for (let k = 0; k < 6; k++) { const y = yTop + (k + .5) * hh / 6; H.text(g, '−', xL + 9, y, { s: 12, c: '#93c5fd' }); H.text(g, '+', xR - 9, y, { s: 12, c: '#fca5a5' }); }
      }
    }
    // field lines (density ∝ E)
    const nl = Math.round(Math.min(14, o.Eshow * 14));
    for (let k = 0; k < nl; k++) {
      const y = cy - hPl / 2 + (k + .5) * hPl / nl, inD = o.ins > 0 && y < cy - hPl / 2 + hPl * o.ins;
      g.globalAlpha = inD ? 0.45 : 0.9; H.arrow(g, xL + 6, y, xR - 6, y, '#fde68a', 1.4, 6); g.globalAlpha = 1;
    }
    // plates
    g.fillStyle = '#cbd5e1'; g.fillRect(xL - 8, cy - hPl / 2, 8, hPl); g.fillRect(xR, cy - hPl / 2, 8, hPl);
    const nq = Math.round(Math.min(12, o.qFrac * 12));
    for (let k = 0; k < nq; k++) { const y = cy - hPl / 2 + (k + .5) * hPl / nq; H.text(g, '+', xL - 16, y, { s: 15, c: '#f87171' }); H.text(g, '−', xR + 16, y, { s: 17, c: '#60a5fa' }); }
    return { xL, xR };
  }
  function spark(g, x1, x2, y, t) { g.save(); g.strokeStyle = '#fff'; g.shadowColor = '#a5f3fc'; g.shadowBlur = 18; g.lineWidth = 3; g.beginPath(); g.moveTo(x1, y); const n = 7; for (let i = 1; i <= n; i++) g.lineTo(x1 + (x2 - x1) * i / n, y + (i < n ? (Math.sin(t * 50 + i * 3) * 14) : 0)); g.stroke(); g.restore(); }
  function battery(g, x, y, V, vert) { g.strokeStyle = '#fde68a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 14, y - 8); g.lineTo(x + 14, y - 8); g.moveTo(x - 8, y + 4); g.lineTo(x + 8, y + 4); g.stroke(); H.text(g, V.toFixed(0) + ' V', x + 34, y - 2, { s: 12, c: '#fde68a', dir: 'ltr' }); }

  PHYS.register('cap', {
    title: 'محاكي المتسعة', sub: 'السعة والعازل والشحن والتفريغ وربط المتسعات',
    modes: [['geom', 'العوامل والعازل'], ['charge', 'الشحن والتفريغ'], ['combo', 'ربط المتسعات'], ['sphere', 'الموصل المنفرد']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      if (mode === 'geom') return geom(api, ui, pre);
      if (mode === 'charge') return charge(api, ui, pre);
      if (mode === 'combo') return combo(api, ui, pre);
      return sphere(api, ui, pre);
    },
  });

  // ---------------- factors, dielectric, connected vs isolated, breakdown
  function geom(api, ui, pre) {
    const S = { A: pre.A ?? 400, d: pre.d ?? 2, V: pre.V ?? 120, mat: pre.mat || 'glass', ins: pre.ins ?? 0, conn: pre.conn ?? true, Q: 0, broke: 0, t: 0, insT: pre.ins ?? 0, al: 0 }; let ready = false;
    let M; const r1 = ui.row();
    const bConn = ui.button(r1, '', '', () => { S.conn = !S.conn; if (S.conn) S.broke = 0; sync(); });
    const bIns = ui.button(r1, '', 'gold', () => { S.insT = S.insT > 0.5 ? 0 : 1; sync(); });
    const r2 = ui.row();
    const bPol = ui.button(r2, '💧 عازل قطبي', '', () => { selM.set('water'); S.ins = 0; S.insT = 1; sync(); });
    const bNon = ui.button(r2, '🧊 عازل غير قطبي', '', () => { selM.set('glass'); S.ins = 0; S.insT = 1; sync(); });
    const sA = ui.slider('المساحة المتقابلة A (بإزاحة إحدى الصفيحتين)', 20, 400, 5, S.A, v => v + ' cm²', v => { S.A = v; });
    const sD = ui.slider('البعد بين الصفيحتين d', 0.2, 8, 0.1, S.d, v => v.toFixed(1) + ' mm', v => { S.d = v; });
    const sV = ui.slider('فولطية البطارية', 0, 2000, 10, S.V, v => v + ' V', v => { S.V = v; });
    const selM = ui.select('المادة العازلة', MATS.map(m => [m[0], m[1]]), S.mat, k => { S.mat = k; S.al = 0; if (ready) sync(); });
    M = ui.meters([['C', 'السعة C'], ['Q', 'الشحنة Q'], ['V', 'فرق الجهد ΔV'], ['E', 'المجال بين الصفيحتين'], ['U', 'الطاقة المختزنة PE', 1]]);
    const G = ui.graph();
    const mat = () => MATS.find(m => m[0] === S.mat);
    const keff = () => 1 + (mat()[2] - 1) * S.ins;
    const C = () => keff() * EPS * (S.A * 1e-4) / (S.d * 1e-3);
    function sync() { bConn.textContent = S.conn ? '② افصل البطارية وضع الفولطميتر' : '① أعد الشحن بالبطارية'; bConn.className = 'ph-btn ' + (S.conn ? 'on' : ''); bIns.textContent = S.insT > 0.5 ? '⬅ أخرج العازل' : '➡ أدخل العازل'; const pol = mat()[4] === 'p'; bPol.classList.toggle('on', pol); bNon.classList.toggle('on', !pol); }
    ready = true; sync(); S.Q = C() * S.V;
    const hist = [];
    function cap() {
      const m = mat(), dv = S.Q / C();
      const polTxt = S.ins > 0.9 ? (m[4] === 'p' ? ' <b>العازل قطبي</b>: جزيئاته ثنائيات قطب دائمية مرتبة عشوائياً، والمجال يجعلها <b>تصطف</b> بموازاته فيتولد مجال Ed معاكس.' : ' <b>العازل غير قطبي</b>: مركز الشحنة الموجبة لجزيئاته منطبق على مركز السالبة، والمجال <b>يزيح</b> الشحنتين فيتحول كل جزيء إلى <b>ثنائي قطب</b> فيتولد مجال Ed معاكس.') : '';
      if (S.broke > 0) return `<b>انهيار كهربائي للعازل!</b> المجال تجاوز قوة العزل (${fmtE(m[3])}) فعبرت شرارة خلال العازل وتفرغت المتسعة. لهذا يُكتب على كل متسعة <b>أقصى فرق جهد</b> تعمل عنده.`;
      if (S.conn && S.ins > 0.05) return `المتسعة <b>متصلة بالبطارية</b>: فرق الجهد ثابت (ΔV = ${S.V} V) لثبوت فولطية المصدر، وإدخال العازل <b>يزيد السعة</b> k مرة، فتسحب البطارية <b>شحنة إضافية</b>: Qk = k Q. والمجال يبقى ثابتاً لثبوت ΔV و d.` + polTxt;
      if (!S.conn && S.ins > 0.05) return `المتسعة <b>مفصولة عن البطارية</b>: الشحنة ثابتة لا تجد طريقاً للخروج. العازل يتولد فيه مجال Ed <b>يعاكس</b> مجال الصفيحتين فيضعفه: Ek = E/k، ف<b>يقل فرق الجهد</b> ΔVk = ΔV/k (هذه تجربة فاراداي) و<b>تزداد السعة</b> Ck = kC.` + polTxt;
      if (S.conn) return 'المتسعة متصلة بالبطارية: أزِح إحدى الصفيحتين جانباً لتغيير <b>المساحة المتقابلة</b> (C ∝ A) أو <b>البعد</b> (C ∝ 1/d) وراقب السعة والشحنة. ثم افصل البطارية وأدخل العازل لترى تجربة فاراداي.';
      return `المتسعة مفصولة: الشحنة ثابتة (Q = ${fmtQ(S.Q)}). إذا أزحت إحدى الصفيحتين فقلّت المساحة المتقابلة يزداد فرق الجهد، وإذا زدت البعد يزداد فرق الجهد، لأن ΔV = Q/C. أدخل العازل وراقب الفولطميتر.`;
    }
    return {
      step(dt) {
        S.t += dt; S.ins += (S.insT - S.ins) * Math.min(1, dt * 2.5); if (Math.abs(S.ins - S.insT) < 0.002) S.ins = S.insT;
        { const Ef = S.Q / C() / (S.d * 1e-3), tgt = S.ins > 0.98 ? Math.min(1, Ef / 3e4) : 0; S.al += (tgt - S.al) * Math.min(1, dt * (tgt > S.al ? 0.6 : 3)); }
        if (S.broke > 0) { S.broke -= dt; if (S.broke <= 0) S.broke = 0; return; }
        if (S.conn) S.Q += (C() * S.V - S.Q) * Math.min(1, dt * 6);
        const E = S.Q / C() / (S.d * 1e-3);
        // breakdown: in the filled part the field is E (same ΔV/d); strength of the weaker medium present
        const m = mat(), strength = S.ins > 0.98 ? m[3] : S.ins < 0.02 ? 3e6 : Math.min(3e6, m[3]);
        if (E > strength) { S.broke = 2.2; S.Q = 0; if (S.conn) { S.conn = false; sync(); } }
        hist.push([S.t, S.Q / C()]); if (hist.length > 300) hist.shift();
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        // plates have a FIXED size (400 cm²); the facing area A is changed by sliding the right plate sideways (as in the book)
        const AMAX = 400, hFull = Math.max(120, Math.min(230, (h - 330) / 2)), sh = hFull * (1 - S.A / AMAX), cx = w * 0.44, gap = 30 + S.d * 34;
        const yTop = 95, hPl = hFull - sh, cy = yTop + sh + hPl / 2, cyL = yTop + hFull / 2, cyR = yTop + sh + hFull / 2;
        const dv = S.Q / C(), E = dv / (S.d * 1e-3), Evac = S.Q / (EPS * S.A * 1e-4);
        const m = mat();
        const { xL, xR } = drawCap(g, cx, cy, hPl, gap, { ins: S.ins, mat: m, t: S.t, Efrac: S.al, Eshow: Math.min(1, E / 1.2e5), qFrac: Math.min(1, S.Q / 4e-8) });
        // non-facing parts of the two plates (no field between them)
        g.fillStyle = '#cbd5e1'; if (sh > 0.5) { g.fillRect(xL - 8, yTop, 8, sh); g.fillRect(xR, yTop + hFull, 8, sh); }
        if (sh > 6) { g.setLineDash([5, 4]); g.strokeStyle = 'rgba(148,163,184,.55)'; g.lineWidth = 1; g.strokeRect(xR, yTop, 8, sh); g.setLineDash([]);
          H.arrow(g, xR + 26, yTop + 4, xR + 26, yTop + sh - 2, '#facc15', 2, 7); H.text(g, 'إزاحة', xR + 52, yTop + sh / 2, { s: 12, c: '#facc15' }); }
        g.strokeStyle = 'rgba(250,204,21,.7)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xL - 20, yTop + sh); g.lineTo(xL - 20, yTop + hFull); g.stroke();
        H.text(g, 'A', xL - 32, cy, { s: 14, c: '#facc15', dir: 'ltr' });
        if (S.broke > 1.6) spark(g, xL, xR, cy, S.t);
        // circuit: battery below with switch
        const yb = yTop + 2 * hFull + 50; g.strokeStyle = '#a5b4fc'; g.lineWidth = 2.5;
        // step 1: battery charges the plates; step 2: battery removed and a voltmeter put in its place (as in the book)
        const gw = S.conn ? 18 : 30;
        g.beginPath(); g.moveTo(xL - 4, cyL); g.lineTo(xL - 60, cyL); g.lineTo(xL - 60, yb); g.lineTo(cx - gw, yb); g.moveTo(cx + gw, yb); g.lineTo(xR + 80, yb); g.lineTo(xR + 80, cyR); g.lineTo(xR + 4, cyR); g.stroke();
        if (S.conn) {
          g.strokeStyle = '#fde68a'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 8, yb - 18); g.lineTo(cx - 8, yb + 18); g.moveTo(cx + 8, yb - 10); g.lineTo(cx + 8, yb + 10); g.stroke();
          H.text(g, '+', cx - 20, yb - 22, { s: 15, c: '#f87171' }); H.text(g, '−', cx + 20, yb - 22, { s: 15, c: '#60a5fa' }); H.text(g, 'بطارية ' + S.V + ' V', cx, yb + 30, { s: 12, c: '#fde68a' });
        } else {
          g.beginPath(); g.arc(cx, yb, 30, 0, 7); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = '#4ade80'; g.lineWidth = 2.5; g.stroke();
          H.text(g, 'V', cx, yb + 13, { s: 12, c: '#4ade80', dir: 'ltr' }); H.text(g, dv.toFixed(0), cx, yb - 6, { s: 15, c: '#4ade80', dir: 'ltr' });
          H.text(g, '+', cx - 40, yb - 20, { s: 14, c: '#f87171' }); H.text(g, '−', cx + 40, yb - 20, { s: 14, c: '#60a5fa' });
          H.text(g, 'فولطميتر: ' + dv.toFixed(1) + ' V', cx, yb + 46, { s: 13, c: '#4ade80' });
        }
        H.text(g, S.conn ? 'الخطوة 1: شحن المتسعة بربطها بالبطارية' : 'الخطوة 2: فُصلت البطارية ورُبط بدلها فولطميتر بين الصفيحتين', cx, yTop - 52, { s: 14, c: '#facc15' });
        H.text(g, 'd', cx, cy + hPl / 2 + 16, { s: 13, c: '#cbd5ff', dir: 'ltr' }); H.arrow(g, cx - 10, cy + hPl / 2 + 16, xL + 2, cy + hPl / 2 + 16, '#94a3b8', 1, 5); H.arrow(g, cx + 10, cy + hPl / 2 + 16, xR - 2, cy + hPl / 2 + 16, '#94a3b8', 1, 5);
        if (S.ins > 0.05) H.text(g, 'Ek = E − Ed', cx, cy - hPl / 2 - 12, { s: 12, c: '#c4b5fd', dir: 'ltr' });
        if (S.ins > 0.5) H.text(g, m[4] === 'p' ? (S.al > 0.8 ? 'جزيئات قطبية: اصطفّت ثنائيات القطب مع المجال' : 'جزيئات قطبية: ثنائيات قطب دائمية تدور لتصطف مع المجال') : (S.al > 0.3 ? 'جزيئات غير قطبية: تحوّل كل جزيء إلى ثنائي قطب كهربائي' : 'جزيئات غير قطبية: مركز الشحنة الموجبة ينطبق على مركز السالبة'), cx, cy + hPl / 2 + 40, { s: 13, c: m[4] === 'p' ? '#7dd3fc' : '#c4b5fd' });
        M.C.textContent = fmtC(C()); M.Q.textContent = fmtQ(S.Q); M.V.textContent = dv.toFixed(1) + ' V'; M.E.textContent = fmtE(E); M.U.textContent = fmtJ(0.5 * C() * dv * dv);
        api.cap(cap());
        const P = H.plot(G, { x0: Math.max(0, S.t - 12), x1: Math.max(12, S.t), y0: 0, y1: Math.max(10, ...hist.map(p => p[1])) * 1.15, xl: 't (s)', yl: 'ΔV (V)' });
        P.g.strokeStyle = '#4ade80'; P.g.lineWidth = 2; P.g.beginPath(); hist.forEach(([t, v], i) => i ? P.g.lineTo(P.X(t), P.Y(v)) : P.g.moveTo(P.X(t), P.Y(v))); P.g.stroke();
      },
    };
  }

  // ---------------- RC charging and discharging
  function charge(api, ui, pre) {
    const S = { V: pre.V ?? 12, C: pre.C ?? 1000, R: pre.R ?? 2, sw: ({discharge:'dis'})[pre.sw] || pre.sw || 'charge', Q: (pre.sw === 'discharge' || pre.sw === 'dis') ? (pre.C ?? 1000) * 1e-6 * (pre.V ?? 12) : 0, t: 0, I: 0 };
    const r = ui.row();
    const b1 = ui.button(r, '⚡ شحن (المفتاح 1)', '', () => { S.sw = 'charge'; sync(); });
    const b2 = ui.button(r, '💡 تفريغ (المفتاح 2)', '', () => { S.sw = 'dis'; sync(); });
    const b3 = ui.button(null, '⏸ افتح المفتاح', '', () => { S.sw = 'open'; sync(); });
    ui.slider('فولطية البطارية', 1, 24, 1, S.V, v => v + ' V', v => S.V = v);
    ui.slider('السعة C', 100, 4700, 100, S.C, v => v + ' µF', v => S.C = v);
    ui.slider('المقاومة R', 0.5, 10, 0.5, S.R, v => v + ' kΩ', v => S.R = v);
    const M = ui.meters([['Q', 'الشحنة Q'], ['V', 'فرق جهد المتسعة'], ['I', 'التيار (mA)'], ['T', 'ثابت الزمن RC']]);
    const G = ui.graph(); const hist = [];
    function sync() { [b1, b2, b3].forEach(b => b.classList.remove('on')); ({ charge: b1, dis: b2, open: b3 })[S.sw].classList.add('on'); }
    sync();
    const dots = Array.from({ length: 26 }, (_, i) => i / 26);
    return {
      step(dt) {
        S.t += dt; const C = S.C * 1e-6, R = S.R * 1e3, Vc = S.Q / C;
        if (S.sw === 'charge') S.I = (S.V - Vc) / R; else if (S.sw === 'dis') S.I = -Vc / R; else S.I = 0;
        S.Q += S.I * dt; for (let i = 0; i < dots.length; i++) dots[i] = (dots[i] + S.I * 1e3 * dt * 0.08 + 1) % 1;
        hist.push([S.t, Vc, S.I * 1e3]); if (hist.length > 600) hist.shift();
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        // circuit laid out exactly like the book's figure (29): K switch (1 = battery/charge, 2 = L2/discharge)
        const C = S.C * 1e-6, Vc = S.Q / C, frac = Math.min(1, Vc / 24), Imax = Math.max(0.1, S.V / S.R), iA = Math.abs(S.I * 1e3), lev = Math.min(1, iA / Imax);
        const W = Math.min(w - 90, 660), cx = w / 2, yM = h * 0.4, hh = Math.max(95, Math.min(150, h * 0.2));
        const xl = cx - W / 2, xr = cx + W / 2, yT = yM - hh, yB = yM + hh;
        const xL2 = xl + W * 0.22, yL1 = yM + hh * 0.5, xG = xl + W * 0.24, xC = xl + W * 0.54, xR = xl + W * 0.3, xBt = xl + W * 0.64;
        const xP = xr - 72, t2 = [xr, yM - 38], t1 = [xr, yM + 38];
        const ch = S.sw === 'charge', ds = S.sw === 'dis', live = iA > 0.002;
        const ON = '#a5b4fc', OFF = '#4b5577';
        const wire = (pts, on) => { g.strokeStyle = on ? ON : OFF; g.lineWidth = 2.6; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
        const dot = (x, y) => { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fillStyle = '#fde68a'; g.fill(); };
        // ---- wires (left vertical through L1, top through L2, bottom through R + battery, middle through G + C)
        wire([[xl, yM], [xl, yL1 - 17]], ch); wire([[xl, yL1 + 17], [xl, yB], [xR - 26, yB]], ch);
        wire([[xR + 26, yB], [xBt - 9, yB]], ch); wire([[xBt + 9, yB], [xr, yB], t1], ch);
        wire([[xl, yM], [xl, yT], [xL2 - 17, yT]], ds); wire([[xL2 + 17, yT], [xr, yT], t2], ds);
        wire([[xl, yM], [xG - 22, yM]], ch || ds); wire([[xG + 22, yM], [xC - 30, yM]], ch || ds); wire([[xC + 30, yM], [xP, yM]], ch || ds);
        dot(xl, yM);
        // ---- capacitor A | B
        drawCap(g, xC, yM, 84, 44, { ins: 0, Eshow: frac, qFrac: frac, t: S.t, Efrac: 0 });
        H.text(g, 'A', xC - 26, yM - 58, { s: 15, c: '#fca5a5', dir: 'ltr' }); H.text(g, 'B', xC + 26, yM - 58, { s: 15, c: '#93c5fd', dir: 'ltr' });
        H.text(g, 'المتسعة C', xC, yM + 62, { s: 12, c: '#cbd5e1' });
        // ---- galvanometer G (needle deflects one way on charging, the other way on discharging)
        g.beginPath(); g.arc(xG, yM, 22, 0, 7); g.fillStyle = '#0f172a'; g.fill(); g.strokeStyle = '#e2e8f0'; g.lineWidth = 2; g.stroke();
        g.strokeStyle = '#64748b'; g.lineWidth = 1; g.beginPath(); g.arc(xG, yM + 10, 22, -Math.PI * 0.82, -Math.PI * 0.18); g.stroke();
        const nd = (S.I >= 0 ? 1 : -1) * lev * 1.0; g.strokeStyle = '#f87171'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(xG, yM + 10); g.lineTo(xG + 22 * Math.sin(nd), yM + 10 - 22 * Math.cos(nd)); g.stroke();
        H.text(g, 'G', xG, yM + 15, { s: 10, c: '#e2e8f0', dir: 'ltr' });
        H.text(g, 'كلفانوميتر', xG, yM - 36, { s: 12, c: '#cbd5e1' });
        if (live) { const d = S.I > 0 ? 1 : -1; H.arrow(g, xG - 18 * d, yM + 40, xG + 18 * d, yM + 40, '#f472b6', 2, 7); H.text(g, 'I', xG, yM + 52, { s: 11, c: '#f472b6', dir: 'ltr' }); }
        // ---- lamps
        function lamp(x, y, b, name, lx, ly) {
          g.beginPath(); g.arc(x, y, 16, 0, 7); g.fillStyle = `rgba(253,224,71,${0.08 + b * 0.9})`; g.shadowColor = '#fde047'; g.shadowBlur = b * 45; g.fill(); g.shadowBlur = 0;
          g.strokeStyle = '#fde68a'; g.lineWidth = 2; g.stroke();
          g.beginPath(); g.moveTo(x - 11, y - 11); g.lineTo(x + 11, y + 11); g.moveTo(x + 11, y - 11); g.lineTo(x - 11, y + 11); g.stroke();
          H.text(g, name, lx, ly, { s: 12, c: '#fde68a' });
        }
        lamp(xL2, yT, ds ? lev : 0, 'مصباح L₂', xL2, yT - 30);
        lamp(xl, yL1, ch ? lev : 0, 'مصباح L₁', xl - 48, yL1);
        // ---- resistor R (zigzag)
        g.strokeStyle = '#e2e8f0'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(xR - 26, yB); for (let i = 0; i < 6; i++) g.lineTo(xR - 22 + i * 8.8, yB + (i % 2 ? 9 : -9)); g.lineTo(xR + 26, yB); g.stroke();
        H.text(g, 'مقاومة R', xR, yB + 26, { s: 12, c: '#cbd5e1' });
        // ---- battery: long plate (+) on the left, short plate (−) on the right
        g.strokeStyle = '#fde68a'; g.lineWidth = 3; g.beginPath(); g.moveTo(xBt - 9, yB - 20); g.lineTo(xBt - 9, yB + 20); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(xBt + 9, yB - 10); g.lineTo(xBt + 9, yB + 10); g.stroke();
        H.text(g, '+', xBt - 22, yB - 18, { s: 16, c: '#f87171', dir: 'ltr' }); H.text(g, '−', xBt + 22, yB - 16, { s: 18, c: '#60a5fa', dir: 'ltr' });
        H.text(g, 'بطارية ' + S.V.toFixed(0) + ' V', xBt, yB + 30, { s: 12, c: '#fde68a' });
        // ---- switch K (pivot + two contacts)
        dot(xP, yM); g.fillStyle = '#e2e8f0'; g.beginPath(); g.arc(t1[0], t1[1], 4.5, 0, 7); g.arc(t2[0], t2[1], 4.5, 0, 7); g.fill();
        H.text(g, '1', t1[0] + 14, t1[1], { s: 14, c: '#e2e8f0', dir: 'ltr' }); H.text(g, '2', t2[0] + 14, t2[1], { s: 14, c: '#e2e8f0', dir: 'ltr' });
        H.text(g, 'K', xP - 2, yM + 22, { s: 14, c: '#facc15', dir: 'ltr' });
        const tip = ch ? t1 : ds ? t2 : [xr - 6, yM - 4];
        g.strokeStyle = '#facc15'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(xP, yM); g.lineTo(tip[0], tip[1]); g.stroke();
        H.text(g, ch ? 'المفتاح على (1): شحن' : ds ? 'المفتاح على (2): تفريغ' : 'المفتاح مفتوح', xr - 40, yT - 26, { s: 12, c: '#facc15' });
        // ---- electrons (blue dots) move opposite to the conventional current
        if (live) {
          const pts = ch ? [[xC - 30, yM], [xl, yM], [xl, yB], [xr, yB], t1, [xP, yM], [xC + 30, yM]]
            : [[xC + 30, yM], [xP, yM], t2, [xr, yT], [xl, yT], [xl, yM], [xC - 30, yM]];
          const segLen = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segLen.push(l); tot += l; }
          for (const u of dots) { let s = u * tot, i = 0; while (i < segLen.length - 1 && s > segLen[i]) { s -= segLen[i]; i++; } const f = s / segLen[i]; const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fillStyle = '#38bdf8'; g.fill(); }
        }
        const tau = S.R * 1e3 * C;
        M.Q.textContent = fmtQ(S.Q); M.V.textContent = Vc.toFixed(2) + ' V'; M.I.textContent = (S.I * 1e3).toFixed(2); M.T.textContent = tau.toFixed(2) + ' s';
        api.cap(S.sw === 'charge' ? (Vc < S.V * 0.98 ? `<b>الشحن</b> (المفتاح على 1): يتوهج المصباح L₁ وينحرف مؤشر الكلفانوميتر G إلى أحد جانبي الصفر. تنتقل الإلكترونات من الصفيحة A إلى الصفيحة B خلال البطارية، فتصبح A موجبة و B سالبة. التيار يبدأ كبيراً ثم <b>يتناقص</b> لأن فرق جهد المتسعة يقترب من فولطية المصدر.` : `اكتمل الشحن: فرق جهد المتسعة <b>يساوي</b> فولطية البطارية (${S.V} V)، فيتوقف التيار (صفر)، وتصبح المتسعة كأنها <b>مفتاح مفتوح</b> في دائرة التيار المستمر.`)
          : S.sw === 'dis' ? (Math.abs(Vc) > 0.05 ? '<b>التفريغ</b> (المفتاح على 2): المتسعة تعمل كمصدر مؤقت، فيتوهج المصباح L₂ ثم يخفت، وينحرف مؤشر الكلفانوميتر <b>بالاتجاه المعاكس</b> لانحرافه في الشحن ثم يعود إلى الصفر. تنتقل الإلكترونات من الصفيحة B إلى الصفيحة A.' : 'انتهى التفريغ: الشحنة صفر، وانطفأ المصباح L₂ وعاد مؤشر الكلفانوميتر إلى الصفر.')
          : 'المفتاح مفتوح: الشحنة <b>تبقى مختزنة</b> في المتسعة، ومعها الطاقة الكهربائية PE = ½ C ΔV².');
        const ymax = Math.max(S.V, 1) * 1.15;
        const P = H.plot(G, { x0: Math.max(0, S.t - 20), x1: Math.max(20, S.t), y0: -ymax, y1: ymax, xl: 't (s)', yl: 'ΔV (V) · I (mA)' });
        P.g.lineWidth = 2; P.g.strokeStyle = '#4ade80'; P.g.beginPath(); hist.forEach(([t, v], i) => i ? P.g.lineTo(P.X(t), P.Y(v)) : P.g.moveTo(P.X(t), P.Y(v))); P.g.stroke();
        P.g.strokeStyle = '#f472b6'; P.g.beginPath(); hist.forEach(([t, , I], i) => { const y = Math.max(-ymax, Math.min(ymax, I)); i ? P.g.lineTo(P.X(t), P.Y(y)) : P.g.moveTo(P.X(t), P.Y(y)); }); P.g.stroke();
        H.text(P.g, 'ΔV', P.X(Math.max(20, S.t)) - 14, P.Y(Vc) - 8, { s: 10, c: '#4ade80', dir: 'ltr' }); H.text(P.g, 'I', P.X(Math.max(20, S.t)) - 6, P.Y(Math.max(-ymax, Math.min(ymax, S.I * 1e3))) - 8, { s: 10, c: '#f472b6', dir: 'ltr' });
      },
    };
  }

  // ---------------- series / parallel
  function combo(api, ui, pre) {
    const S = { type: pre.type || 'parallel', V: pre.V ?? 12, C: [pre.c1 ?? 2, pre.c2 ?? 4, pre.c3 ?? 6], n: pre.n ?? 3, f: 0 };
    const r = ui.row();
    const bS = ui.button(r, '⛓ توالي', '', () => { S.type = 'series'; S.f = 0; sync(); });
    const bP = ui.button(r, '☰ توازي', '', () => { S.type = 'parallel'; S.f = 0; sync(); });
    ui.slider('فولطية المصدر', 1, 60, 1, S.V, v => v + ' V', v => { S.V = v; S.f = 0; });
    ui.slider('عدد المتسعات', 2, 3, 1, S.n, v => v, v => { S.n = v; S.f = 0; });
    S.C.forEach((c, i) => ui.slider('C' + (i + 1), 1, 12, 1, c, v => v + ' µF', v => { S.C[i] = v; S.f = 0; }));
    const M = ui.meters([['eq', 'السعة المكافئة Ceq'], ['Q', 'الشحنة الكلية Q'], ['U', 'الطاقة الكلية', 1]]);
    const tbl = ui.note('');
    function sync() { bS.classList.toggle('on', S.type === 'series'); bP.classList.toggle('on', S.type === 'parallel'); }
    sync();
    return {
      step(dt) { S.f = Math.min(1, S.f + dt * 0.8); },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const cs = S.C.slice(0, S.n), ser = S.type === 'series';
        const Ceq = ser ? 1 / cs.reduce((a, c) => a + 1 / c, 0) : cs.reduce((a, c) => a + c, 0);
        const Qt = Ceq * S.V; // µC
        const Q = cs.map(c => ser ? Qt : c * S.V), V = cs.map((c, i) => Q[i] / c);
        const cx = w * 0.45, top = 90, bot = Math.min(h - 140, 420);
        g.strokeStyle = '#a5b4fc'; g.lineWidth = 2.5;
        if (ser) {
          const x0 = cx - 260, x1 = cx + 260, y = top + 60, step = (x1 - x0) / (S.n + 1);
          g.beginPath(); g.moveTo(x0, y); for (let i = 0; i < S.n; i++) { const xc = x0 + step * (i + 1); g.lineTo(xc - 22, y); g.moveTo(xc + 22, y); } g.lineTo(x1, y); g.lineTo(x1, bot); g.lineTo(cx + 20, bot); g.moveTo(cx - 20, bot); g.lineTo(x0, bot); g.lineTo(x0, y); g.stroke();
          for (let i = 0; i < S.n; i++) { const xc = x0 + step * (i + 1); drawCap(g, xc, y, 70, 44, { ins: 0, Eshow: S.f * Math.min(1, V[i] / 30), qFrac: S.f * Math.min(1, Q[i] / 60), t: 0, Efrac: 0 }); H.text(g, 'C' + (i + 1) + ' = ' + cs[i] + ' µF', xc, y - 52, { s: 12, c: '#c7d2fe', dir: 'ltr' }); H.text(g, 'Q = ' + (Q[i] * S.f).toFixed(1) + ' µC', xc, y + 54, { s: 12, c: '#fca5a5', dir: 'ltr' }); H.text(g, 'ΔV = ' + (V[i] * S.f).toFixed(2) + ' V', xc, y + 72, { s: 12, c: '#86efac', dir: 'ltr' }); }
        } else {
          const xl = cx - 220, xr = cx + 220, ys = []; for (let i = 0; i < S.n; i++) ys.push(top + 20 + i * (bot - top - 60) / S.n);
          g.beginPath(); g.moveTo(xl, ys[0]); g.lineTo(xl, bot); g.lineTo(cx - 20, bot); g.moveTo(cx + 20, bot); g.lineTo(xr, bot); g.lineTo(xr, ys[0]);
          ys.forEach(y => { g.moveTo(xl, y); g.lineTo(cx - 22, y); g.moveTo(cx + 22, y); g.lineTo(xr, y); }); g.stroke();
          ys.forEach((y, i) => { drawCap(g, cx, y, 56, 44, { ins: 0, Eshow: S.f * Math.min(1, V[i] / 30), qFrac: S.f * Math.min(1, Q[i] / 200), t: 0, Efrac: 0 }); H.text(g, 'C' + (i + 1) + ' = ' + cs[i] + ' µF', cx - 140, y, { s: 12, c: '#c7d2fe', dir: 'ltr' }); H.text(g, 'Q = ' + (Q[i] * S.f).toFixed(1) + ' µC  ·  ΔV = ' + (V[i] * S.f).toFixed(1) + ' V', cx + 150, y, { s: 12, c: '#fca5a5', dir: 'ltr' }); });
        }
        g.strokeStyle = '#fde68a'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 8, bot - 18); g.lineTo(cx - 8, bot + 18); g.moveTo(cx + 8, bot - 10); g.lineTo(cx + 8, bot + 10); g.stroke(); H.text(g, S.V + ' V', cx, bot + 30, { s: 13, c: '#fde68a', dir: 'ltr' });
        M.eq.textContent = Ceq.toFixed(3) + ' µF'; M.Q.textContent = (Qt * S.f).toFixed(2) + ' µC'; M.U.textContent = (0.5 * Ceq * S.V * S.V).toFixed(1) + ' µJ';
        tbl.innerHTML = ser ? `<b>التوالي</b>: الشحنة <b>متساوية</b> على كل المتسعات (Q = ${Qt.toFixed(2)} µC)، وفرق الجهد <b>يتوزع</b> عليها: ΔV = ΔV₁ + ΔV₂${S.n > 2 ? ' + ΔV₃' : ''}. 1/Ceq = 1/C₁ + 1/C₂${S.n > 2 ? ' + 1/C₃' : ''}، فالسعة المكافئة <b>أصغر من أصغر سعة</b>.`
          : `<b>التوازي</b>: فرق الجهد <b>متساوٍ</b> على كل المتسعات (${S.V} V)، والشحنة الكلية <b>تتوزع</b>: Q = Q₁ + Q₂${S.n > 2 ? ' + Q₃' : ''}. Ceq = C₁ + C₂${S.n > 2 ? ' + C₃' : ''}، فالسعة المكافئة <b>أكبر من أكبر سعة</b>.`;
        api.cap(ser ? 'في ربط التوالي يمر <b>مسار واحد</b> للشحنة، فتظهر الشحنة نفسها على كل متسعة بالحث، والمتسعة ذات السعة الأصغر يكون عليها <b>فرق الجهد الأكبر</b>.'
          : 'في ربط التوازي كل متسعة متصلة مباشرة بقطبي المصدر، فلها فرق الجهد نفسه، والمتسعة ذات السعة الأكبر تختزن <b>الشحنة الأكبر</b>.');
      },
    };
  }

  // ---------------- isolated sphere: why it can't store much charge (V = kQ/r, breakdown of air)
  function sphere(api, ui, pre) {
    const S = { r: pre.r ?? 10, Q: 0, add: false, spark: 0, t: 0 };
    const r = ui.row();
    const bAdd = ui.button(r, '➕ أضف شحنة باستمرار', 'go', () => { S.add = !S.add; bAdd.textContent = S.add ? '⏸ أوقف الإضافة' : '➕ أضف شحنة باستمرار'; });
    ui.button(r, '↺ فرّغ', '', () => { S.Q = 0; });
    ui.slider('نصف قطر الكرة r', 2, 30, 1, S.r, v => v + ' cm', v => S.r = v);
    const M = ui.meters([['Q', 'الشحنة Q'], ['V', 'الجهد V = kQ/r'], ['E', 'المجال عند السطح', 1]]);
    return {
      step(dt) { S.t += dt; if (S.add && !S.spark) S.Q += dt * 0.15e-6 * (S.r / 10); const E = 9e9 * S.Q / Math.pow(S.r / 100, 2); if (E > 3e6) { S.spark = 0.8; S.Q = S.Q * 0.2; } if (S.spark) { S.spark = Math.max(0, S.spark - dt); } },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const cx = w * 0.42, cy = h * 0.42, R = 20 + S.r * 4, V = 9e9 * S.Q / (S.r / 100), E = V / (S.r / 100);
        const gr = g.createRadialGradient(cx - R / 3, cy - R / 3, R / 6, cx, cy, R); gr.addColorStop(0, '#e2e8f0'); gr.addColorStop(1, '#64748b'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
        g.fillStyle = '#475569'; g.fillRect(cx - 5, cy + R, 10, 120); H.text(g, 'قاعدة عازلة', cx + 50, cy + R + 100, { s: 12, c: '#94a3b8' });
        const n = Math.round(Math.min(24, S.Q / 0.05e-6 * (10 / S.r)));
        for (let i = 0; i < n; i++) { const a = i / n * 6.283; H.text(g, '+', cx + (R - 9) * Math.cos(a), cy + (R - 9) * Math.sin(a), { s: 13, c: '#dc2626' }); }
        const nl = Math.min(16, Math.round(E / 3e6 * 16));
        for (let i = 0; i < nl; i++) { const a = i / nl * 6.283; H.arrow(g, cx + (R + 4) * Math.cos(a), cy + (R + 4) * Math.sin(a), cx + (R + 40 + E / 3e6 * 40) * Math.cos(a), cy + (R + 40 + E / 3e6 * 40) * Math.sin(a), '#fde68a', 1.4, 6); }
        if (S.spark > 0) { g.save(); g.strokeStyle = '#fff'; g.shadowColor = '#a5f3fc'; g.shadowBlur = 20; g.lineWidth = 3; for (let k = 0; k < 3; k++) { const a = -0.6 + k * 0.5; g.beginPath(); let x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); g.moveTo(x, y); for (let i = 0; i < 6; i++) { x += 18 * Math.cos(a) + (Math.random() - .5) * 16; y += 18 * Math.sin(a) + (Math.random() - .5) * 16; g.lineTo(x, y); } g.stroke(); } g.restore(); }
        M.Q.textContent = fmtQ(S.Q); M.V.textContent = (V / 1000).toFixed(1) + ' kV'; M.E.textContent = fmtE(E) + '  (حد انهيار الهواء 3 MV/m)';
        api.cap(S.spark > 0 ? '<b>تفريغ كهربائي (شرارة)</b>: المجال حول الكرة وصل حد انهيار الهواء، ففقدت الكرة معظم شحنتها. لذلك <b>نادراً ما يستعمل الموصل الكروي المنفرد</b> لتخزين الشحنات.'
          : 'كل إضافة للشحنة Q ترفع جهد الكرة V = kQ/r، فيزداد فرق الجهد بينها وبين الهواء ويزداد المجال عند سطحها، حتى يحصل التفريغ: ↑Q ← ↑V ← ↑ΔV ← ↑E ← شرارة.');
      },
    };
  }
})();
// Electromagnetic induction (chapter 2). Every mode is driven by a real physical model in SI units:
// faraday : finite bar magnet (axial field B(z) of a uniformly magnetised cylinder) moving along a coil axis, λ = NΦ, ε = −dλ/dt, I = ε/R
// rod     : ε = BLv, I = ε/R, F = BIL (opposes v); free rod decays v = v0 e^(−t/τ), τ = mR/(B²L²)
// eddy    : pendulum θ'' = −(g/ℓ) sinθ − γ(θ) θ', eddy damping γ ∝ σ B² × (plate area inside the field)
// gen     : Φ = NBA cosωt, ε = NBAω sinωt (slip rings) or |ε| (split-ring commutator)
// motor   : I = (V − kω)/R, τ = kI, J dω/dt = τ − τload − bω (back emf ε = kω)
// trans   : ideal transformer Vs/Vp = Ns/Np, Is/Ip = Np/Ns, Pin = Pout ; DC → output only while the primary current changes
// mutual  : L1 di1/dt = v − R1 i1 , ε2 = −M di1/dt , i2 = ε2/R2
// self    : L di/dt = V − Ri (switch closed) ; on opening the coil current is forced through the neon lamp → ε = i (R + Rneon)
(function () {
  const H = PHYS.H;
  const P = (pre, k, d) => (pre && pre[k] !== undefined && pre[k] !== null ? pre[k] : d);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const K = (w, h) => clamp(Math.min(w / 900, h / 520), 0.42, 1.2);
  const fs = (k, n) => Math.max(11, Math.round(n * k));
  function fmt(v, u, d) {
    d = d === undefined ? 3 : d; const a = Math.abs(v);
    if (!isFinite(v)) return '—';
    if (a === 0) return '0 ' + u;
    const pr = a >= 1e6 ? [1e6, 'M'] : a >= 1e3 ? [1e3, 'k'] : a >= 1 ? [1, ''] : a >= 1e-3 ? [1e-3, 'm'] : a >= 1e-6 ? [1e-6, 'µ'] : [1e-9, 'n'];
    const x = v / pr[0]; return x.toPrecision(d).replace(/\.?0+$/, m => (m.indexOf('.') >= 0 ? '' : m)) + ' ' + pr[1] + u;
  }
  function capHeight(api) { const c = api.view.querySelector('.ph-cap'); return c && c.style.display !== 'none' ? c.offsetHeight + 16 : 0; }
  function capper(api) { let last = null; return s => { if (s !== last) { last = s; api.cap(s); } }; }

  // ---------- rolling history + graph
  function Roll(win) { const r = { a: [], win, ym: 0 }; r.push = (t, v) => { r.a.push([t].concat(v)); while (r.a.length > 2 && r.a[0][0] < t - win - 0.2) r.a.shift(); }; r.clear = () => { r.a.length = 0; r.ym = 0; }; return r; }
  function drawRoll(G, r, t, ser, o) {
    let m = o.min || 1e-9;
    for (const p of r.a) if (p[0] >= t - r.win) for (const s of ser) if (!s.norm) m = Math.max(m, Math.abs(p[s.i]));
    r.ym = r.ym ? (m * 1.15 > r.ym ? m * 1.15 : Math.max(m * 1.15, r.ym * 0.985)) : m * 1.15;
    const y1 = o.y1 !== undefined ? o.y1 : r.ym, y0 = o.y0 !== undefined ? o.y0 : (o.pos ? 0 : -r.ym);
    const w = r.win, xt = [-w * 0.75, -w * 0.5, -w * 0.25].map(v => +v.toFixed(w < 1 ? 3 : 1));
    const Pl = H.plot(G, { x0: -w, x1: 0, y0, y1, xl: o.xl || 't (s)', yl: o.yl, xt });
    const g = Pl.g;
    ser.forEach(s => {
      let sc = 1;
      if (s.norm) { let mm = 1e-12; for (const p of r.a) mm = Math.max(mm, Math.abs(p[s.i])); sc = (y1 * 0.85) / mm; }
      g.save(); g.strokeStyle = s.c; g.lineWidth = s.lw || 2.2; if (s.dash) g.setLineDash(s.dash);
      g.beginPath(); let first = true;
      for (const p of r.a) { if (p[0] < t - w) continue; const x = Pl.X(p[0] - t), y = Pl.Y(clamp(p[s.i] * sc, y0, y1)); if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y); }
      g.stroke(); g.restore();
    });
    let ly = 24; ser.forEach(s => { H.text(g, s.lab, Pl.f.w - 10, ly, { s: 11, c: s.c, a: 'right' }); ly += 14; });
    return Pl;
  }
  function line(g, pts, c, lw) { g.strokeStyle = c; g.lineWidth = lw || 2; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); }

  // ---------- drawing parts
  function galv(g, x, y, r, frac, title, val, k, oneSided) {
    g.save();
    H.rr(g, x - r, y - r * 0.95, 2 * r, r * 1.45, 10); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = '#facc15'; g.lineWidth = 2; g.stroke();
    const py = y + r * 0.3, R = r * 0.95, a0 = oneSided ? -Math.PI * 0.85 : -Math.PI / 2 - 1.0, a1 = oneSided ? -Math.PI * 0.15 : -Math.PI / 2 + 1.0;
    g.strokeStyle = '#64748b'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, py, R * 0.92, a0, a1); g.stroke();
    for (let i = 0; i <= 10; i++) { const a = a0 + (a1 - a0) * i / 10, L = i % 5 === 0 ? 9 : 5; g.beginPath(); g.moveTo(x + R * 0.92 * Math.cos(a), py + R * 0.92 * Math.sin(a)); g.lineTo(x + (R * 0.92 - L) * Math.cos(a), py + (R * 0.92 - L) * Math.sin(a)); g.stroke(); }
    const f = clamp(frac, oneSided ? 0 : -1.08, 1.08), a = oneSided ? a0 + (a1 - a0) * f : -Math.PI / 2 + f * 1.0;
    g.strokeStyle = '#f87171'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, py); g.lineTo(x + R * 0.86 * Math.cos(a), py + R * 0.86 * Math.sin(a)); g.stroke();
    g.fillStyle = '#e2e8f0'; g.beginPath(); g.arc(x, py, 3.5, 0, 7); g.fill();
    if (!oneSided) H.text(g, '0', x, py - R * 0.62, { s: 10, c: '#94a3b8', dir: 'ltr' });
    H.text(g, title, x, y + r * 0.5 + fs(k, 12), { s: fs(k, 12), c: '#facc15' });
    if (val) H.text(g, val, x, y - r * 0.95 - fs(k, 12), { s: fs(k, 13), c: '#4ade80', dir: 'ltr' });
    g.restore();
  }
  function magnet(g, x0, x1, cy, hh, leftPole, k) {
    const xm = (x0 + x1) / 2, rp = leftPole === 'N';
    g.fillStyle = rp ? '#dc2626' : '#2563eb'; g.fillRect(x0, cy - hh, xm - x0, 2 * hh);
    g.fillStyle = rp ? '#2563eb' : '#dc2626'; g.fillRect(xm, cy - hh, x1 - xm, 2 * hh);
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.strokeRect(x0, cy - hh, x1 - x0, 2 * hh);
    H.text(g, rp ? 'N' : 'S', x0 + (xm - x0) * 0.3, cy, { s: fs(k, 16), c: '#fff', dir: 'ltr' });
    H.text(g, rp ? 'S' : 'N', x1 - (x1 - xm) * 0.3, cy, { s: fs(k, 16), c: '#fff', dir: 'ltr' });
  }
  function lamp(g, x, y, r, b, col) {
    b = clamp(b, 0, 1.4);
    if (b > 0.02) { const gr = g.createRadialGradient(x, y, 1, x, y, r * (1.2 + 2.6 * b)); gr.addColorStop(0, `rgba(${col},${Math.min(1, 0.9 * b)})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * (1.2 + 2.6 * b), 0, 7); g.fill(); }
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = b > 0.02 ? `rgba(${col},${0.25 + 0.6 * Math.min(1, b)})` : 'rgba(148,163,184,.15)'; g.fill(); g.strokeStyle = '#e2e8f0'; g.lineWidth = 1.5; g.stroke();
    g.strokeStyle = b > 0.05 ? '#fff7d6' : '#94a3b8'; g.beginPath(); g.moveTo(x - r * 0.5, y + r * 0.2); g.lineTo(x - r * 0.25, y - r * 0.3); g.lineTo(x, y + r * 0.2); g.lineTo(x + r * 0.25, y - r * 0.3); g.lineTo(x + r * 0.5, y + r * 0.2); g.stroke();
  }
  function battery(g, x, y, k, lab, vert) {
    g.save(); g.strokeStyle = '#fde68a'; g.lineWidth = 3;
    if (vert) { g.beginPath(); g.moveTo(x - 14 * k - 4, y - 7); g.lineTo(x + 14 * k + 4, y - 7); g.moveTo(x - 8 * k - 2, y + 5); g.lineTo(x + 8 * k + 2, y + 5); g.stroke(); H.text(g, '+', x + 22 * k + 6, y - 12, { s: 14, c: '#f87171' }); }
    else { g.beginPath(); g.moveTo(x - 7, y - 14 * k - 4); g.lineTo(x - 7, y + 14 * k + 4); g.moveTo(x + 5, y - 8 * k - 2); g.lineTo(x + 5, y + 8 * k + 2); g.stroke(); H.text(g, '+', x - 16, y - 16 * k - 6, { s: 14, c: '#f87171' }); }
    if (lab) H.text(g, lab, x, vert ? y + 22 : y + 22 * k + 14, { s: fs(k, 12), c: '#fde68a', dir: 'ltr' });
    g.restore();
  }
  function swDraw(g, x0, y, x1, closed) { // horizontal knife switch between x0 and x1
    g.save(); g.strokeStyle = '#e2e8f0'; g.lineWidth = 2.5; g.fillStyle = '#e2e8f0';
    g.beginPath(); g.arc(x0, y, 3.5, 0, 7); g.fill(); g.beginPath(); g.arc(x1, y, 3.5, 0, 7); g.fill();
    g.beginPath(); g.moveTo(x0, y); if (closed) g.lineTo(x1, y); else g.lineTo(x0 + (x1 - x0) * 0.85, y - (x1 - x0) * 0.5); g.stroke(); g.restore();
  }
  function circArrow(g, x, y, r, ccw, c, a) { // circular current loop with arrowheads (screen coordinates, y down)
    g.save(); g.globalAlpha = a; g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0.3, Math.PI * 2 - 0.3); g.stroke();
    const dir = ccw ? -1 : 1; // ccw on screen means decreasing angle
    for (const an of [0, Math.PI]) { const px = x + r * Math.cos(an), py = y + r * Math.sin(an), tx = -Math.sin(an) * dir, ty = Math.cos(an) * dir; g.beginPath(); g.moveTo(px + tx * 6, py + ty * 6); g.lineTo(px - tx * 2 - ty * 5, py - ty * 2 + tx * 5); g.lineTo(px - tx * 2 + ty * 5, py - ty * 2 - tx * 5); g.fill(); }
    g.restore();
  }
  // ----- glossy 3D solenoid + glowing field lines (style requested by the teacher) -----
  const FLC = {};
  function dipoleLines(L, R, n, sp) {
    sp = sp || 1; // local units: axis along +x, N face at +x, centre at origin. stadium-shaped loops like a real solenoid picture; points follow the field direction
    const key = L.toFixed(0) + '|' + R.toFixed(0) + '|' + n + '|' + sp; if (FLC[key]) return FLC[key];
    const out = [], bz = (p0, p1, p2, p3, m, arr) => { for (let i = 1; i <= m; i++) { const t = i / m, u = 1 - t; arr.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } };
    for (let i = 0; i < n; i++) for (const sg of [-1, 1]) {
      const y0 = sg * R * Math.max(0.12, 0.88 - 0.14 * i), hh = sg * R * (1 + sp * (0.35 + 0.62 * Math.pow(i + 1, 1.25))), e = R * sp * (0.7 + 0.5 * i) + L * 0.06 * i, xh = L / 2;
      const pts = [[xh, y0]];
      bz([xh, y0], [xh + e * 1.05, y0], [xh + e, hh], [xh - L * 0.08, hh], 18, pts);
      pts.push([-xh + L * 0.08, hh]);
      bz([-xh + L * 0.08, hh], [-xh - e, hh], [-xh - e * 1.05, y0], [-xh, y0], 18, pts);
      out.push({ pts, closed: true });
    }
    for (const f of [-0.6, -0.2, 0.2, 0.6]) out.push({ pts: [[-L / 2, f * R], [L / 2, f * R]], inner: true });
    return (FLC[key] = out);
  }
  // draw lines of a dipole whose N face is at (xN,yN) and S face at (xS,yS) (screen), radius R (screen px). a: 0..1 strength, t: time
  function glowField(g, xS, yS, xN, yN, R, a, t, opt) {
    if (a < 0.02) return; opt = opt || {};
    const L = Math.hypot(xN - xS, yN - yS), cx = (xS + xN) / 2, cy = (yS + yN) / 2, an = Math.atan2(yN - yS, xN - xS), lines = dipoleLines(L, R, opt.n || 5, opt.sp || 1);
    g.save(); g.translate(cx, cy); g.rotate(an); g.lineCap = 'round'; g.lineJoin = 'round';
    if (opt.clip) { g.beginPath(); g.rect(opt.clip[0], opt.clip[1], opt.clip[2], opt.clip[3]); g.clip(); }
    const A = clamp(a, 0, 1), col = opt.col || '120,200,255';
    for (const ln of lines) { if (ln.inner && opt.noInner) continue; const p = ln.pts;
      g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) g.lineTo(p[i][0], p[i][1]);
      g.setLineDash([]); g.strokeStyle = `rgba(${col},${0.13 * A})`; g.lineWidth = 7; g.stroke();
      g.strokeStyle = `rgba(${col},${0.75 * A})`; g.lineWidth = 1.5; g.stroke();
      g.strokeStyle = `rgba(240,250,255,${0.85 * A})`; g.lineWidth = 2.4; g.setLineDash([2, 44]); g.lineDashOffset = -(t * 60) % 46; g.stroke(); }
    g.restore(); g.setLineDash([]);
  }
  // horizontal solenoid split into back / front passes so field lines can run inside it
  const COILPAL = { gold: ['#5b3a06', '#f9e08b', '#d39b1c', '#6b4206', '251,191,36'], copper: ['#5a2306', '#ffc48a', '#e0762a', '#6a2a08', '251,146,60'], green: ['#064e3b', '#a7f3d0', '#10b981', '#064e3b', '52,211,153'] };
  function solenoidBack(g, x0, x1, cy, ry, n, o) {
    o = o || {}; const rx = Math.max(3, ry * 0.26);
    if (o.core !== false) { const gr = g.createLinearGradient(0, cy - ry * 0.8, 0, cy + ry * 0.8); gr.addColorStop(0, '#334155'); gr.addColorStop(0.35, '#64748b'); gr.addColorStop(1, '#0f172a');
      g.fillStyle = gr; g.fillRect(x0 - rx * 0.6, cy - ry * 0.78, x1 - x0 + rx * 1.2, ry * 1.56);
      g.fillStyle = '#1e293b'; g.beginPath(); g.ellipse(x0 - rx * 0.6, cy, rx * 0.9, ry * 0.78, 0, 0, 7); g.fill(); }
    const pitch = (x1 - x0) / n; g.strokeStyle = COILPAL[o.pal || 'gold'][3]; g.lineWidth = Math.max(2, pitch * 0.55);
    for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * pitch; g.beginPath(); g.ellipse(x, cy, rx, ry, 0, Math.PI / 2, Math.PI * 1.5); g.stroke(); }
  }
  function solenoidFront(g, x0, x1, cy, ry, n, o) {
    o = o || {}; const rx = Math.max(3, ry * 0.26), P = COILPAL[o.pal || 'gold'], on = clamp(o.on || 0, 0, 1), pitch = (x1 - x0) / n, lw = Math.max(2.4, pitch * 0.62);
    if (o.core !== false) { g.fillStyle = '#475569'; g.beginPath(); g.ellipse(x1 + rx * 0.6, cy, rx * 0.9, ry * 0.78, 0, 0, 7); g.fill(); g.strokeStyle = '#94a3b8'; g.lineWidth = 1; g.stroke(); }
    const gr = g.createLinearGradient(0, cy - ry, 0, cy + ry); gr.addColorStop(0, P[0]); gr.addColorStop(0.28, P[1]); gr.addColorStop(0.55, P[2]); gr.addColorStop(1, P[3]);
    for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * pitch;
      if (on > 0.03) { g.strokeStyle = `rgba(${P[4]},${0.28 * on})`; g.lineWidth = lw * 2.4; g.beginPath(); g.ellipse(x, cy, rx, ry, 0, -Math.PI / 2, Math.PI / 2); g.stroke(); }
      g.strokeStyle = gr; g.lineWidth = lw; g.beginPath(); g.ellipse(x, cy, rx, ry, 0, -Math.PI / 2, Math.PI / 2); g.stroke();
      g.strokeStyle = 'rgba(255,250,220,.75)'; g.lineWidth = Math.max(0.8, lw * 0.22); g.beginPath(); g.ellipse(x, cy, rx, ry, 0, -1.25, -0.55); g.stroke(); }
  }
  function coilHalf(g, xs, cy, rx, ry, front, col, lw) { g.strokeStyle = col; g.lineWidth = lw; for (const x of xs) { g.beginPath(); g.ellipse(x, cy, rx, ry, 0, front ? -Math.PI / 2 : Math.PI / 2, front ? Math.PI / 2 : Math.PI * 1.5); g.stroke(); } }
  function zig(g, x, y0, y1, n, amp) { g.beginPath(); g.moveTo(x, y0); for (let i = 1; i < 2 * n; i++) g.lineTo(x + (i % 2 ? amp : -amp), y0 + (y1 - y0) * i / (2 * n)); g.lineTo(x, y1); g.stroke(); }
  function dotsOnPath(g, pts, phase, c, n) { // moving charge dots along a polyline (phase in path-length units)
    let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    g.fillStyle = c; const sp = L / n;
    for (let j = 0; j < n; j++) { let s = ((phase + j * sp) % L + L) % L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const f = s / seg[i]; g.beginPath(); g.arc(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, 3, 0, 7); g.fill(); break; } s -= seg[i]; } }
  }
  function poles(g, xN, xS, cy, pw, ph, k) { // generator / motor magnet poles (N left, S right)
    const face = (x, c0, c1, c2) => { const gr = g.createLinearGradient(x, 0, x + pw, 0); gr.addColorStop(0, c0); gr.addColorStop(0.45, c1); gr.addColorStop(1, c2); g.fillStyle = gr; H.rr(g, x, cy - ph / 2, pw, ph, 8); g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1; g.stroke(); };
    face(xN - pw, '#7f1d1d', '#ef4444', '#b91c1c'); face(xS, '#1e3a8a', '#3b82f6', '#1e40af');
    H.text(g, 'N', xN - pw / 2, cy, { s: fs(k, 22), c: '#fff', dir: 'ltr' }); H.text(g, 'S', xS + pw / 2, cy, { s: fs(k, 22), c: '#fff', dir: 'ltr' });
    const t = performance.now() / 1000; g.save(); g.lineCap = 'round';
    for (let i = -3; i <= 3; i++) { const y = cy + i * ph * 0.14; g.beginPath(); g.moveTo(xN + 2, y); g.lineTo(xS - 2, y);
      g.setLineDash([]); g.strokeStyle = 'rgba(120,200,255,.12)'; g.lineWidth = 7; g.stroke(); g.strokeStyle = 'rgba(120,200,255,.55)'; g.lineWidth = 1.4; g.stroke();
      g.strokeStyle = 'rgba(240,250,255,.85)'; g.lineWidth = 2.4; g.setLineDash([2, 40]); g.lineDashOffset = -(t * 60) % 42; g.stroke(); }
    g.restore(); g.setLineDash([]);
  }
  function rotor(g, cx, cy, a, hc, th, nT, sideDir, k) { // rectangular coil rotating about vertical axis; th = angle between normal and B
    const s = Math.sin(th), c = Math.cos(th), xa = cx - a * s, xb = cx + a * s; // side A at −a·sinθ (depth +a·cosθ)
    const front = c >= 0 ? 'A' : 'B';
    g.save();
    g.fillStyle = s >= 0 ? 'rgba(250,204,21,.14)' : 'rgba(56,189,248,.14)'; g.fillRect(Math.min(xa, xb), cy - hc / 2, Math.abs(xb - xa), hc);
    const n = clamp(Math.round(nT) + 2, 3, 7), on = clamp(Math.abs(sideDir), 0, 1);
    const side = (x, fr) => { const gr = g.createLinearGradient(x - 6, 0, x + 6, 0); if (fr) { gr.addColorStop(0, '#6b4206'); gr.addColorStop(0.4, '#fde68a'); gr.addColorStop(0.7, '#d39b1c'); gr.addColorStop(1, '#5b3a06'); } else { gr.addColorStop(0, '#3b2504'); gr.addColorStop(0.5, '#8a5a12'); gr.addColorStop(1, '#3b2504'); }
      if (fr && on > 0.05) { g.strokeStyle = `rgba(251,191,36,${0.25 * on})`; g.lineWidth = 18; g.beginPath(); g.moveTo(x, cy - hc / 2); g.lineTo(x, cy + hc / 2); g.stroke(); }
      g.strokeStyle = gr; g.lineWidth = 10; g.beginPath(); g.moveTo(x, cy - hc / 2); g.lineTo(x, cy + hc / 2); g.stroke(); };
    const xbk = front === 'A' ? xb : xa, xfr = front === 'A' ? xa : xb;
    side(xbk, false);
    for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 1.8; g.strokeStyle = i % 2 ? '#e0a526' : '#b7791f'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(xa, cy - hc / 2 + o); g.lineTo(xb, cy - hc / 2 + o); g.moveTo(xa, cy + hc / 2 + o); g.lineTo(xb, cy + hc / 2 + o); g.stroke(); }
    side(xfr, true);
    g.strokeStyle = 'rgba(255,250,220,.7)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(xfr - 2, cy - hc / 2 + 4); g.lineTo(xfr - 2, cy + hc / 2 - 4); g.stroke();
    // axis
    g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(cx, cy - hc / 2 - 22 * k); g.lineTo(cx, cy + hc / 2 + 10); g.stroke(); g.setLineDash([]);
    // current arrows: sideDir = +1 means side A current points down (screen)
    if (Math.abs(sideDir) > 0.03 && Math.abs(xb - xa) > 6) {
      const al = clamp(Math.abs(sideDir), 0.25, 1), d = sideDir > 0 ? 1 : -1, L = hc * 0.22;
      g.globalAlpha = al; H.arrow(g, xa, cy - d * L, xa, cy + d * L, '#4ade80', 3, 10); H.arrow(g, xb, cy + d * L, xb, cy - d * L, '#4ade80', 3, 10); g.globalAlpha = 1;
    }
    g.restore();
  }

  PHYS.register('induct', {
    title: 'محاكي الحث الكهرومغناطيسي', sub: 'فراداي ولنز، الساق المتحركة، التيارات الدوامة، المولد، المحرك، المحولة، الحث المتبادل والذاتي',
    modes: [['faraday', 'تجربة فراداي ولنز'], ['rod', 'الساق المتحركة'], ['eddy', 'التيارات الدوامة'], ['gen', 'المولد'], ['motor', 'المحرك'], ['trans', 'المحولة'], ['mutual', 'حلقة فراداي (الحث المتبادل)'], ['act1', 'نشاط (1): الحث بثلاث حالات'], ['lenz', 'قانون لنز (كل الحالات)'], ['iron', 'ساق حديد داخل ملف'], ['self', 'الحث الذاتي']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      const f = { faraday, rod, eddy, gen, motor, trans, mutual, self, act1, lenz, iron }[mode] || faraday;
      return f(api, ui, pre);
    },
  });

  // =====================================================================================  faraday & Lenz
  function faraday(api, ui, pre) {
    const cap = capper(api);
    const S = { pole: P(pre, 'pole', 'N') === 'S' ? 'S' : 'N', sp: clamp(+P(pre, 'speed', 1.5), 0, 3), N: clamp(+P(pre, 'turns', 200), 50, 500), mo: P(pre, 'motion', 'in'), p: 0, t: 0, hold: 0, lam: 0, emf: 0, I: 0, Ish: 0, v: 0, dl: 0 };
    if (['in', 'out', 'still'].indexOf(S.mo) < 0) S.mo = 'in';
    const Lm = 0.10, Rm = 0.02, Br = 1.0, Aeff = Math.PI * 0.02 * 0.02, LC = 0.08, P0 = -0.12, P1 = 0.09, PS = -0.03;
    const Bax = z => Br / 2 * ((z + Lm) / Math.hypot(Rm, z + Lm) - z / Math.hypot(Rm, z));
    const phiAvg = p => { let s = 0; for (let i = 0; i < 24; i++) s += Bax((i + 0.5) / 24 * LC - p); return (S.pole === 'N' ? 1 : -1) * s / 24 * Aeff; };
    const Rt = () => 10 + 0.04 * S.N;
    const roll = Roll(6);
    S.p = S.mo === 'in' ? P0 : S.mo === 'out' ? P1 : PS;
    ui.select('القطب المواجه للملف', [['N', 'القطب الشمالي N'], ['S', 'القطب الجنوبي S']], S.pole, v => { S.pole = v; });
    ui.slider('سرعة المغناطيس v', 0, 3, 0.1, S.sp, v => (v * 10).toFixed(0) + ' cm/s', v => { S.sp = v; });
    ui.slider('عدد لفات الملف N', 50, 500, 10, S.N, v => v + ' لفة', v => { S.N = v; });
    const r = ui.row(); const bs = {};
    const setMo = m => { S.mo = m; S.hold = 0; if (m === 'in' && S.p >= P1 - 1e-4) S.p = P0; if (m === 'out' && S.p <= P0 + 1e-4) S.p = P1; Object.keys(bs).forEach(k => bs[k].classList.toggle('on', k === m)); };
    bs.in = ui.button(r, '➡ قرّب المغناطيس', '', () => setMo('in'));
    bs.out = ui.button(r, '⬅ أبعد المغناطيس', '', () => setMo('out'));
    bs.still = ui.button(r, '⏸ أوقف المغناطيس (ساكن)', 'wide', () => setMo('still'));
    setMo(S.mo);
    const M = ui.meters([['phi', 'الفيض لكل لفة Φ'], ['lam', 'الفيض الكلي NΦ'], ['emf', 'ε المحتثة'], ['I', 'التيار المحتث I'], ['R', 'مقاومة الدائرة'], ['v', 'سرعة الحركة النسبية']]);
    const G = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> ما العامل الأساسي لتوليد التيار المحتث؟ ← <b>تغير الفيض المغناطيسي لوحدة الزمن</b> ΔΦ/Δt. جرّب: سرعة أكبر أو لفات أكثر ← ε أكبر، المغناطيس ساكن ← لا تيار، عكس القطب أو عكس الحركة ← ينعكس اتجاه التيار. <b>قانون لنز:</b> القطب المتولد في وجه الملف يعاكس الحركة دائماً (تنافر عند التقريب، تجاذب عند الإبعاد).');
    function step(dt) {
      S.t += dt; let v = 0;
      if (S.mo === 'in') { if (S.p < P1) { v = S.sp * 0.1; S.p = Math.min(P1, S.p + v * dt); } else { S.hold += dt; if (S.hold > 1.8) { S.p = P0; S.hold = 0; } } }
      else if (S.mo === 'out') { if (S.p > P0) { v = -S.sp * 0.1; S.p = Math.max(P0, S.p + v * dt); } else { S.hold += dt; if (S.hold > 1.8) { S.p = P1; S.hold = 0; } } }
      const h = 2e-4; S.dl = S.N * (phiAvg(S.p + h) - phiAvg(S.p - h)) / (2 * h);
      S.v = v; S.emf = -S.dl * v; S.I = S.emf / Rt(); S.lam = S.N * phiAvg(S.p);
      S.Ish += (S.I - S.Ish) * Math.min(1, dt * 14);
      roll.push(S.t, [S.emf * 1000, S.lam * 1000]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu);
      const ppm = Math.min(w * 0.86 / 0.36, hu * 0.42 / 0.08), X0 = (w - 0.36 * ppm) / 2, X = x => X0 + (x + 0.24) * ppm;
      const cy = Math.max(70, hu * 0.36), ry = Math.min(0.03 * ppm, hu * 0.17), mh = Math.min(0.02 * ppm, ry * 0.62);
      const nv = clamp(Math.round(S.N / 25), 4, 20), xs = []; for (let i = 0; i < nv; i++) xs.push(X((i + 0.5) / nv * LC));
      const rx = Math.max(3, ry * 0.25), Inorm = clamp(Math.abs(S.Ish) / 0.03, 0, 1);
      const mx0 = X(S.p - Lm), mx1 = X(S.p), nTv = clamp(Math.round(S.N / 10), 10, 30), dldI = -S.emf;
      solenoidBack(g, X(0), X(LC), cy, ry, nTv, { core: false });
      // glowing field lines of the magnet (and of the induced current in the coil)
      if (S.pole === 'N') glowField(g, mx0, cy, mx1, cy, mh, 0.9, S.t); else glowField(g, mx1, cy, mx0, cy, mh, 0.9, S.t);
      if (Inorm > 0.06) { if (dldI > 0) glowField(g, X(LC), cy, X(0), cy, ry * 0.8, Inorm * 0.8, S.t, { col: '110,231,183', noInner: true, n: 3 }); else glowField(g, X(0), cy, X(LC), cy, ry * 0.8, Inorm * 0.8, S.t, { col: '110,231,183', noInner: true, n: 3 }); }
      magnet(g, mx0, mx1, cy, mh, S.pole === 'N' ? 'S' : 'N', k);
      solenoidFront(g, X(0), X(LC), cy, ry, nTv, { core: false, on: Inorm });
      // induced current arrows on front arcs: up when dλ/dt>0 (B_ind toward −x)
      const dld = -S.emf; // dλ/dt
      if (Inorm > 0.04) { g.save(); g.globalAlpha = clamp(Inorm * 1.5, 0.3, 1); for (let i = 0; i < nv; i += 2) { const x = xs[i] + rx; H.arrow(g, x, cy + (dld > 0 ? 14 : -14), x, cy + (dld > 0 ? -14 : 14), '#4ade80', 3, 9); } g.restore(); }
      // Lenz poles on coil faces
      const cl = X(0) - rx - 4, cr = X(LC) + rx + 4;
      if (Inorm > 0.04) {
        const near = dld > 0 ? 'N' : 'S', far = near === 'N' ? 'S' : 'N', cN = '#f87171', cS = '#60a5fa';
        H.text(g, near, cl - 14, cy - ry - 12, { s: fs(k, 18), c: near === 'N' ? cN : cS, dir: 'ltr' }); H.text(g, far, cr + 14, cy - ry - 12, { s: fs(k, 18), c: far === 'N' ? cN : cS, dir: 'ltr' });
        H.text(g, 'قطب متولد (لنز)', (cl + cr) / 2, cy - ry - fs(k, 30), { s: fs(k, 12), c: '#fca5a5' });
        // Lenz force on magnet
        const fx = mx1 - 10, dirF = S.v > 0 ? -1 : 1, L = 30 + 30 * Inorm;
        H.arrow(g, (mx0 + mx1) / 2, cy + mh + 18, (mx0 + mx1) / 2 + dirF * L * k, cy + mh + 18, '#f472b6', 3, 9);
        H.text(g, S.v > 0 ? 'قوة تنافر تعاكس التقريب' : 'قوة تجاذب تعاكس الإبعاد', (mx0 + mx1) / 2, cy + mh + 36, { s: fs(k, 12), c: '#f9a8d4' });
        void fx;
      }
      // velocity arrow
      if (Math.abs(S.v) > 1e-4) H.arrow(g, (mx0 + mx1) / 2 - S.v / Math.abs(S.v) * 25 * k, cy - mh - 14, (mx0 + mx1) / 2 + S.v / Math.abs(S.v) * 25 * k, cy - mh - 14, '#e2e8f0', 2, 7);
      // wires + galvanometer
      const gr = clamp(46 * k, 30, 52), gy = Math.min(hu - gr * 0.5 - 28, cy + ry + gr + 60 * k), gx = X(LC / 2);
      g.strokeStyle = '#a5b4fc'; g.lineWidth = 2; line(g, [[xs[0], cy + ry], [xs[0], gy], [gx - gr, gy]], '#a5b4fc', 2); line(g, [[xs[nv - 1], cy + ry], [xs[nv - 1], gy], [gx + gr, gy]], '#a5b4fc', 2);
      galv(g, gx, gy, gr, S.Ish / 0.06, 'كلفانوميتر', fmt(Math.abs(S.Ish) < 1e-5 ? 0 : S.Ish, 'A'), k);
      H.text(g, `ε = −N ΔΦ/Δt = ${(S.emf * 1000).toFixed(1)} mV`, Math.min(w - 170, w * 0.5), Math.max(20, cy - ry - fs(k, 60)), { s: fs(k, 14), c: '#fde68a', dir: 'ltr' });
      // meters
      M.phi.textContent = fmt(S.lam / S.N, 'Wb'); M.lam.textContent = fmt(S.lam, 'Wb'); M.emf.textContent = fmt(S.emf, 'V'); M.I.textContent = fmt(S.I, 'A'); M.R.textContent = Rt().toFixed(0) + ' Ω'; M.v.textContent = (Math.abs(S.v) * 100).toFixed(0) + ' cm/s';
      drawRoll(G, roll, S.t, [{ i: 1, c: '#fde68a', lab: 'ε (mV)' }, { i: 2, c: '#60a5fa', lab: 'NΦ (نسبي)', norm: 1, dash: [5, 4] }], { yl: 'ε (mV)', min: 5 });
      const pn = S.pole === 'N' ? 'الشمالي' : 'الجنوبي';
      if (Math.abs(S.v) < 1e-6) cap(`المغناطيس <b>ساكن</b> بالنسبة للملف ← الفيض الذي يخترق الملف <b>ثابت</b> (<bdi dir="ltr">ΔΦ/Δt = 0</bdi>) ← لا تتولد قوة دافعة محتثة و<b>قراءة الكلفانوميتر صفر</b>${S.mo !== 'still' ? ' (تعاد الحركة بعد لحظة)' : ''}.`);
      else if (S.v > 0) cap(`القطب ${pn} <b>يقترب</b> من الملف ← الفيض <b>يتزايد</b> ← تتولد <bdi dir="ltr">ε = −NΔΦ/Δt</bdi> وينساب تيار محتث يجعل وجه الملف القريب قطباً <b>${pn === 'الشمالي' ? 'شمالياً N' : 'جنوبياً S'}</b> فيتنافر مع المغناطيس ويعاكس التقريب (<b>قانون لنز</b>).`);
      else cap(`القطب ${pn} <b>يبتعد</b> عن الملف ← الفيض <b>يتناقص</b> ← ينعكس اتجاه التيار المحتث ويصبح وجه الملف القريب قطباً <b>${pn === 'الشمالي' ? 'جنوبياً S' : 'شمالياً N'}</b> يجذب المغناطيس ليعاكس الإبعاد (<b>قانون لنز</b>).`);
    }
    return { step, draw };
  }

  // =====================================================================================  moving rod (motional emf)
  function rod(api, ui, pre) {
    const cap = capper(api);
    const S = { B: clamp(+P(pre, 'B', 0.8), 0.1, 2), L: clamp(+P(pre, 'L', 0.5), 0.1, 1), v0: clamp(+P(pre, 'v', 4), 0, 10), R: clamp(+P(pre, 'R', 2), 0.5, 20), v: 0, dir: 1, free: false, m: 0.2, x: 0.25, t: 0, ph: 0 };
    S.v = S.v0;
    const roll = Roll(6);
    ui.slider('كثافة الفيض B', 0.1, 2, 0.05, S.B, v => v.toFixed(2) + ' T', v => { S.B = v; });
    ui.slider('طول الساق L', 0.1, 1, 0.05, S.L, v => v.toFixed(2) + ' m', v => { S.L = v; });
    const sv = ui.slider('سرعة الساق v', 0, 10, 0.1, S.v0, v => v.toFixed(1) + ' m/s', v => { S.v0 = v; if (!S.free) S.v = v; });
    ui.slider('مقاومة الدائرة R', 0.5, 20, 0.5, S.R, v => v.toFixed(1) + ' Ω', v => { S.R = v; });
    const r = ui.row();
    ui.button(r, '⇄ اعكس اتجاه الحركة', '', () => { S.dir = -S.dir; });
    const bF = ui.button(r, '', '', () => { S.free = !S.free; S.v = S.v0; roll.clear(); sync(); });
    const bL = ui.button(null, '🚀 اقذف الساق من جديد', 'go', () => { S.v = S.v0; roll.clear(); });
    function sync() { bF.textContent = S.free ? '✋ اسحبها بسرعة ثابتة' : '🕊 اتركها حرة (بلا سحب)'; bF.classList.toggle('on', S.free); bL.style.display = S.free ? '' : 'none'; }
    sync(); void sv;
    const M = ui.meters([['e', 'ε = BLv'], ['I', 'التيار المحتث I = ε/R'], ['F', 'القوة المغناطيسية F = BIL'], ['P', 'القدرة المتبددة I²R'], ['v', 'السرعة v'], ['x', 'قوة السحب / τ']]);
    const G = ui.graph();
    ui.note('<b>تذكّر:</b> ε<sub>motional</sub> = B L v (v ⊥ B). القوة المغناطيسية على الساق F = B I L = B²L²v/R <b>تعاكس اتجاه السرعة دائماً</b> (لنز)، لذا يلزم بذل شغل بقوة ساحبة F<sub>pull</sub> = F<sub>B</sub> للمحافظة على سرعة ثابتة، وهذا الشغل يتحول إلى طاقة كهربائية P = F v = I²R. إذا تُركت الساق حرة تتباطأ وتقف.');
    const ma = () => S.B * S.B * S.L * S.L / (S.m * S.R);
    function step(dt) {
      S.t += dt;
      if (S.free) S.v *= Math.exp(-ma() * dt);
      S.x += S.dir * S.v * dt * 0.1; if (S.x > 1) S.x = 0.12; if (S.x < 0.12) S.x = 1;
      const I = S.B * S.L * S.v / S.R; S.ph += I * dt * 60 * S.dir;
      roll.push(S.t, [S.v, I]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu);
      const e = S.B * S.L * S.v, I = e / S.R, F = S.B * I * S.L, Pw = I * I * S.R;
      const xa = w * 0.1, xb = w * 0.9, cy = Math.max(hu * 0.45, 120 * k), gap = (40 + S.L * 200) * Math.min(1, hu / 520) * Math.max(0.8, k), yT = cy - gap / 2, yB = cy + gap / 2;
      // B field
      const nB = clamp(Math.round(S.B * 5), 1, 10);
      g.save(); g.globalAlpha = 0.25 + 0.06 * nB; const step = Math.max(26, 70 - nB * 4) * Math.max(0.7, k);
      for (let x = xa + 20; x < xb; x += step) for (let y = Math.max(50, yT - 60 * k); y < yB + 60 * k; y += step) H.text(g, '×', x, y, { s: fs(k, 14), c: '#60a5fa', dir: 'ltr' });
      g.restore();
      H.text(g, 'B⃗ داخل في الصفحة ⊗', xa + 10, Math.max(56, yT - 70 * k) - 22, { s: fs(k, 13), c: '#93c5fd', a: 'left' });
      // rails + resistor
      const xr = xa + 30, xRod = xr + 30 + S.x * (xb - xr - 50);
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 5; g.beginPath(); g.moveTo(xr, yT); g.lineTo(xb, yT); g.moveTo(xr, yB); g.lineTo(xb, yB); g.stroke();
      g.strokeStyle = '#fde68a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xr, yT); g.lineTo(xr, yT + gap * 0.25); g.stroke(); zig(g, xr, yT + gap * 0.25, yB - gap * 0.25, 5, 9); g.beginPath(); g.moveTo(xr, yB - gap * 0.25); g.lineTo(xr, yB); g.stroke();
      H.text(g, 'R', xr - 22, cy, { s: fs(k, 15), c: '#fde68a', dir: 'ltr' });
      // circuit area (flux)
      g.fillStyle = 'rgba(96,165,250,.08)'; g.fillRect(xr, yT, xRod - xr, gap);
      // current dots (conventional) : rod up when dir=+1
      if (I > 1e-4) { const loop = S.dir > 0 ? [[xRod, yB], [xRod, yT], [xr, yT], [xr, yB], [xRod, yB]] : [[xRod, yT], [xRod, yB], [xr, yB], [xr, yT], [xRod, yT]]; dotsOnPath(g, loop, Math.abs(S.ph), '#4ade80', 18); }
      // rod
      g.fillStyle = '#f59e0b'; g.fillRect(xRod - 5, yT - 12, 10, gap + 24);
      const up = S.dir > 0; // positive charges pushed up when moving right
      if (S.v > 0.05) { const nq = clamp(Math.round(e * 2) + 1, 1, 4); for (let i = 0; i < nq; i++) { H.text(g, '+', xRod + 16, (up ? yT : yB) + (up ? 1 : -1) * (8 + i * 12), { s: fs(k, 15), c: '#f87171' }); H.text(g, '−', xRod + 16, (up ? yB : yT) + (up ? -1 : 1) * (8 + i * 12), { s: fs(k, 15), c: '#60a5fa' }); } }
      // arrows: v, F_B, F_pull
      const vl = clamp(S.v * 8, 0, 90) * k;
      if (S.v > 0.05) {
        H.arrow(g, xRod, yT - 26, xRod + S.dir * (vl + 14), yT - 26, '#e2e8f0', 3, 9); H.text(g, 'v⃗', xRod + S.dir * (vl + 26), yT - 26, { s: fs(k, 14), c: '#e2e8f0', dir: 'ltr' });
        const fl = clamp(F * 40, 8, 110) * k;
        H.arrow(g, xRod, cy, xRod - S.dir * fl, cy, '#f472b6', 4, 10); H.text(g, 'F⃗B', xRod - S.dir * (fl + 20), cy - 14, { s: fs(k, 14), c: '#f472b6', dir: 'ltr' });
        if (!S.free) { H.arrow(g, xRod, cy + gap * 0.3, xRod + S.dir * fl, cy + gap * 0.3, '#a3e635', 4, 10); H.text(g, 'F⃗pull', xRod + S.dir * (fl + 26), cy + gap * 0.3 - 14, { s: fs(k, 13), c: '#a3e635', dir: 'ltr' }); }
        H.text(g, up ? 'I ↑' : 'I ↓', xRod - S.dir * 22, yT + gap * 0.18, { s: fs(k, 14), c: '#4ade80', dir: 'ltr' });
      }
      H.text(g, 'L', xRod + (S.dir > 0 ? -18 : 18), yB - gap * 0.2, { s: fs(k, 14), c: '#fcd34d', dir: 'ltr' });
      // right hand rule box
      const by = Math.min(hu - (w > 640 ? 22 : 38), yB + 50 * k);
      if (w > 640) H.text(g, `قاعدة الكف اليمنى: الأصابع من v⃗ نحو B⃗ ← الإبهام يشير إلى القوة على الشحنات الموجبة (نحو ${up ? 'الأعلى' : 'الأسفل'})`, w / 2, by, { s: fs(k, 13), c: '#cbd5ff' });
      else { H.text(g, 'قاعدة الكف اليمنى: الأصابع من v⃗ نحو B⃗', w / 2, by, { s: 11, c: '#cbd5ff' }); H.text(g, `الإبهام ← القوة على الشحنات الموجبة (نحو ${up ? 'الأعلى' : 'الأسفل'})`, w / 2, by + 16, { s: 11, c: '#cbd5ff' }); }
      H.text(g, `ε = B L v = ${S.B.toFixed(2)} × ${S.L.toFixed(2)} × ${S.v.toFixed(2)} = ${e.toFixed(3)} V`, xa + 4, Math.max(56, yT - 70 * k), { s: fs(k, 14), c: '#fde68a', dir: 'ltr', a: 'left' });
      M.e.textContent = fmt(e, 'V'); M.I.textContent = fmt(I, 'A'); M.F.textContent = fmt(F, 'N'); M.P.textContent = fmt(Pw, 'W'); M.v.textContent = S.v.toFixed(2) + ' m/s';
      M.x.textContent = S.free ? 'τ = ' + (1 / ma()).toFixed(2) + ' s' : 'F = ' + fmt(F, 'N');
      drawRoll(G, roll, S.t, [{ i: 1, c: '#e2e8f0', lab: 'v (m/s)' }, { i: 2, c: '#4ade80', lab: 'I (A)' }], { yl: 'v , I', pos: 1, min: 0.5 });
      if (S.v < 0.02) cap(S.free ? 'توقفت الساق: القوة المغناطيسية المعرقلة استهلكت طاقتها الحركية كلها وتحولت إلى <b>حرارة في المقاومة</b>. اضغط «اقذف الساق من جديد».' : 'الساق ساكنة ← لا تقطع خطوط الفيض ← <b>ε = 0</b> ولا ينساب تيار. حرّك منزلق السرعة.');
      else if (S.free) cap(`الساق <b>حرة</b>: التيار المحتث يولد قوة <bdi dir="ltr">F = B²L²v/R</bdi> <b>تعاكس الحركة</b> (لنز)، فتتباطأ الساق أسياً <bdi dir="ltr">v = v₀e<sup>−t/τ</sup></bdi> حيث <bdi dir="ltr">τ = mR/(B²L²) = ${(1 / ma()).toFixed(2)} s</bdi> (الكتلة 0.2 kg). زد B أو L أو قلل R ← توقف أسرع.`);
      else cap(`الشحنات الموجبة في الساق تتأثر بقوة <b>qvB</b> فتتجمع في الطرف ${up ? 'العلوي' : 'السفلي'} فتنشأ <b><bdi dir="ltr">ε = BLv = ${e.toFixed(2)} V</bdi></b> وينساب تيار <b><bdi dir="ltr">I = ${I.toFixed(2)} A</bdi></b>. القوة <bdi dir="ltr">F<sub>B</sub> = BIL = ${F.toFixed(2)} N</bdi> تعاكس v، فتبذل القوة الساحبة شغلاً يتحول إلى طاقة كهربائية <bdi dir="ltr">${Pw.toFixed(2)} W</bdi>.`);
    }
    return { step, draw };
  }

  // =====================================================================================  eddy currents (Waltenhofen pendulum)
  function eddy(api, ui, pre) {
    const cap = capper(api);
    const S = { slots: !!P(pre, 'slots', false), B: 1.0, A0: 45, th: 0, om: 0, t: 0, tr: 0, held: 0.4, P: 0 };
    const ell = 0.45, gg = 9.8, m = 0.25, half = 0.07, pole = 0.06, air = 0.03;
    const kap = () => (S.slots ? 0.35 : 6.0);
    const ov = th => { const x = ell * Math.sin(th); return Math.max(0, Math.min(x + half, pole) - Math.max(x - half, -pole)) / (2 * pole); };
    const gam = th => kap() * S.B * S.B * ov(th);
    let run = [], ghost = null, ghostLab = '';
    function release() { if (run.length > 10) { ghost = run; ghostLab = run.lab; } run = []; run.lab = S.slots ? 'مشقوقة' : 'غير مشقوقة'; S.th = S.A0 * Math.PI / 180; S.om = 0; S.tr = 0; S.held = 0.35; }
    const r = ui.row();
    const bS = ui.button(r, '', 'gold', () => { S.slots = !S.slots; sync(); release(); });
    ui.button(r, '↶ أزح البندول وأطلقه', 'go', release);
    ui.slider('كثافة فيض المغناطيس B', 0, 1.5, 0.05, S.B, v => v.toFixed(2) + ' T', v => { S.B = v; });
    ui.slider('زاوية الإزاحة الابتدائية', 10, 70, 1, S.A0, v => v + '°', v => { S.A0 = v; });
    function sync() { bS.textContent = S.slots ? 'الصفيحة: مشقوقة (شقوق)' : 'الصفيحة: كاملة (غير مشقوقة)'; }
    sync(); release();
    const M = ui.meters([['th', 'الزاوية θ'], ['v', 'سرعة الصفيحة'], ['P', 'قدرة التيارات الدوامة'], ['E', 'الطاقة الميكانيكية'], ['g', 'معامل الإخماد γ ∝ B²', 1]]);
    const G = ui.graph();
    ui.note('<b>نشاط وزاري:</b> بندولان متماثلان من الألمنيوم، أحدهما صفيحة كاملة والآخر صفيحة مشقوقة. الكاملة <b>تتوقف</b> عند مرورها بين القطبين لأن التيارات الدوامة فيها كبيرة وتولد قوة معرقلة (لنز)، أما المشقوقة فتهتز مدة أطول لأن الشقوق <b>تزيد المقاومة</b> وتقطع مسارات التيارات الدوامة. <b>التطبيق:</b> تُصنع قلوب المحولات من صفائح رقيقة معزولة لتقليل الضياع الحراري.');
    function step(dt) {
      S.t += dt;
      if (S.held > 0) { S.held -= dt; return; }
      const n = 8, h = dt / n;
      for (let i = 0; i < n; i++) { const a = -(gg / ell) * Math.sin(S.th) - (gam(S.th) + air) * S.om; S.om += a * h; S.th += S.om * h; }
      S.tr += dt; S.P = m * ell * ell * gam(S.th) * S.om * S.om;
      if (S.tr <= 12) run.push([S.tr, S.th * 180 / Math.PI]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu);
      const px = w * 0.5, py = Math.max(30, hu * 0.06), Lp = Math.min(hu * 0.62, w * 0.75), pl = 0.14 / ell * Lp, ps = 2 * pole / ell * Lp;
      const by = py + Lp; // lowest point of plate centre
      g.fillStyle = 'rgba(37,99,235,.35)'; H.rr(g, px - ps / 2 + 8, by - ps * 0.6 - 8, ps, ps * 1.2, 6); g.fill(); H.text(g, 'S', px + ps / 2 + 2, by - ps * 0.6 - 16, { s: fs(k, 14), c: '#93c5fd', dir: 'ltr' });
      // pendulum
      const x = px + Lp * Math.sin(S.th), y = py + Lp * Math.cos(S.th);
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 3; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
      g.fillStyle = '#e2e8f0'; g.beginPath(); g.arc(px, py, 5, 0, 7); g.fill();
      g.save(); g.translate(x, y); g.rotate(-S.th);
      g.fillStyle = '#9ca3af'; g.fillRect(-pl / 2, -pl / 2, pl, pl);
      if (S.slots) { g.fillStyle = '#0b1022'; for (let i = 1; i < 6; i++) g.fillRect(-pl / 2 + i * pl / 6 - 2, -pl * 0.25, 4, pl * 0.75 + 1); }
      g.strokeStyle = '#e5e7eb'; g.lineWidth = 1.5; g.strokeRect(-pl / 2, -pl / 2, pl, pl);
      g.restore();
      // front pole N (translucent) with B into page
      g.fillStyle = 'rgba(220,38,38,.28)'; H.rr(g, px - ps / 2, by - ps * 0.6, ps, ps * 1.2, 6); g.fill(); g.strokeStyle = '#f87171'; g.lineWidth = 2; g.stroke();
      g.save(); g.globalAlpha = 0.3 + 0.4 * S.B / 1.5; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) H.text(g, '×', px - ps / 3 + i * ps / 3, by - ps * 0.4 + j * ps * 0.4, { s: fs(k, 13), c: '#fecaca', dir: 'ltr' }); g.restore();
      H.text(g, 'N', px - ps / 2 - 12, by - ps * 0.6 + 4, { s: fs(k, 14), c: '#f87171', dir: 'ltr' });
      H.text(g, 'قطب N (أمام الصفيحة) و S (خلفها) ، B⃗ داخل الصفحة', px, by + ps * 0.6 + 16, { s: fs(k, 12), c: '#fca5a5' });
      // eddy loops at the field edges: leading (entering) ccw, trailing (leaving) cw (B into page)
      const o = ov(S.th), sp = Math.abs(S.om * ell), mv = S.om > 0 ? 1 : -1, strength = clamp(S.B * sp * (S.slots ? 0.25 : 1.6), 0, 1);
      if (o > 0 && o < 0.999 && strength > 0.05) {
        const edgeX = mv > 0 ? px - ps / 2 : px + ps / 2, inside = x + mv * pl * 0.25 - edgeX; void inside;
        const entering = Math.abs(x - px) > 1e-3 ? (Math.sign(px - x) === mv) : true;
        const ex = entering ? x + mv * pl * 0.22 : x - mv * pl * 0.22;
        if (S.slots) { for (let i = 0; i < 3; i++) circArrow(g, ex - pl * 0.17 + i * pl * 0.17, y + pl * 0.1, pl * 0.06, entering, '#4ade80', strength); }
        else circArrow(g, ex, y, pl * 0.22, entering, '#4ade80', strength);
        H.text(g, entering ? 'دوامة عكس عقارب الساعة (الفيض يتزايد)' : 'دوامة مع عقارب الساعة (الفيض يتناقص)', px, Math.min(hu - 14, by + ps * 0.6 + 36), { s: fs(k, 12), c: '#86efac' });
      }
      if (o > 0 && sp > 0.05) { const fl = clamp(gam(S.th) * sp * 12, 6, 90) * k; H.arrow(g, x, y - pl * 0.7, x - mv * fl, y - pl * 0.7, '#f472b6', 3.5, 9); H.text(g, 'F⃗B معرقلة', x - mv * (fl + 30), y - pl * 0.7 - 12, { s: fs(k, 12), c: '#f9a8d4' }); }
      const E = m * gg * ell * (1 - Math.cos(S.th)) + 0.5 * m * Math.pow(ell * S.om, 2);
      M.th.textContent = (S.th * 180 / Math.PI).toFixed(1) + '°'; M.v.textContent = sp.toFixed(2) + ' m/s'; M.P.textContent = fmt(S.P, 'W'); M.E.textContent = fmt(E, 'J'); M.g.textContent = gam(S.th).toFixed(2) + ' s⁻¹';
      // graph θ(t) since release with ghost of previous run
      const Pl = H.plot(G, { x0: 0, x1: 10, y0: -75, y1: 75, xl: 't (s)', yl: 'θ (°)', xt: [2, 4, 6, 8] });
      if (ghost) { Pl.g.save(); Pl.g.setLineDash([5, 4]); line(Pl.g, ghost.filter(p => p[0] <= 10).map(p => [Pl.X(p[0]), Pl.Y(p[1])]), '#94a3b8', 1.6); Pl.g.restore(); H.text(Pl.g, 'السابقة: ' + ghostLab, Pl.f.w - 10, 38, { s: 11, c: '#94a3b8', a: 'right' }); }
      line(Pl.g, run.filter(p => p[0] <= 10).map(p => [Pl.X(p[0]), Pl.Y(p[1])]), '#facc15', 2.2); H.text(Pl.g, 'الحالية: ' + run.lab, Pl.f.w - 10, 24, { s: 11, c: '#facc15', a: 'right' });
      if (S.held > 0) cap('أُزيح البندول جانباً... سيُترك ليهتز بين قطبي المغناطيس.');
      else if (S.B < 0.05) cap('لا يوجد مجال مغناطيسي ← لا تيارات دوامة ← يهتز البندول طويلاً (الإخماد بمقاومة الهواء فقط).');
      else if (E < 0.002) cap(S.slots ? 'توقف البندول المشقوق أخيراً بعد اهتزازات عديدة.' : `<b>توقفت الصفيحة الكاملة</b> بسرعة: تيارات دوامة كبيرة تولدت فيها عند دخولها وخروجها من المجال، وقوتها المغناطيسية <b>عرقلت الحركة</b> (لنز) وحوّلت الطاقة الحركية إلى <b>حرارة</b>. جرّب الصفيحة المشقوقة.`);
      else if (S.slots) cap('الصفيحة <b>مشقوقة</b>: الشقوق تقطع مسارات التيارات الدوامة وتزيد المقاومة فتصغر التيارات الدوامة والقوة المعرقلة، لذا <b>يستمر الاهتزاز مدة أطول</b> (قارن بالمنحني المتقطع).');
      else cap('الصفيحة <b>كاملة</b>: عند <b>دخولها</b> المجال يتزايد الفيض خلالها فتدور التيارات الدوامة عكس عقارب الساعة، وعند <b>خروجها</b> يتناقص فتدور معها؛ وفي الحالتين تظهر قوة <b>معرقلة</b> للحركة فيُخمد الاهتزاز بسرعة.');
    }
    return { step, draw };
  }

  // =====================================================================================  AC / DC generator
  function gen(api, ui, pre) {
    const cap = capper(api);
    const S = { f: clamp(+P(pre, 'f', 1), 0.2, 60), N: clamp(+P(pre, 'N', 200), 10, 1000), B: clamp(+P(pre, 'B', 0.5), 0.05, 1.5), A: clamp(+P(pre, 'A', 100), 10, 500), dc: !!P(pre, 'dc', false), ts: 0 };
    const roll = Roll(2);
    const sl = () => Math.min(1, 0.6 / S.f);
    ui.slider('تردد الدوران f', 0.2, 60, 0.1, S.f, v => v.toFixed(1) + ' Hz', v => { S.f = v; roll.win = 2 / v; });
    ui.slider('عدد لفات الملف N', 10, 1000, 10, S.N, v => v + ' لفة', v => { S.N = v; });
    ui.slider('كثافة الفيض B', 0.05, 1.5, 0.05, S.B, v => v.toFixed(2) + ' T', v => { S.B = v; });
    ui.slider('مساحة الملف A', 10, 500, 5, S.A, v => v + ' cm²', v => { S.A = v; });
    const r = ui.row();
    const bD = ui.button(r, '', 'gold wide', () => { S.dc = !S.dc; sync(); });
    function sync() { bD.textContent = S.dc ? 'مولد تيار مستمر: مبادل (حلقة مشقوقة) ⇄ حوّل إلى متناوب' : 'مولد تيار متناوب: حلقتا انزلاق ⇄ حوّل إلى مستمر'; }
    sync(); roll.win = 2 / S.f;
    const M = ui.meters([['em', 'εmax = NBAω'], ['e', 'ε الآنية'], ['eff', 'القيمة المؤثرة / المعدل'], ['phi', 'الفيض Φ = BA cosθ'], ['th', 'الزاوية θ'], ['w', 'السرعة الزاوية ω']]);
    const G = ui.graph();
    ui.note('<b>تذكّر:</b> ε = NBAω sin(ωt). تكون ε <b>عظمى</b> عندما يكون مستوي الملف <b>موازياً</b> للمجال (الفيض صفر لكن معدل تغيره أعظم)، وتكون <b>صفراً</b> عندما يكون مستوي الملف <b>عمودياً</b> على المجال (الفيض أعظم). المبادل في مولد التيار المستمر يعكس ربط طرفي الملف كل نصف دورة فيصبح التيار باتجاه واحد (متغير المقدار).');
    function step(dt) { S.ts += dt * sl(); const w = 2 * Math.PI * S.f, th = w * S.ts, A = S.A * 1e-4, e = S.N * S.B * A * w * Math.sin(th); roll.push(S.ts, [S.dc ? Math.abs(e) : e, S.N * S.B * A * Math.cos(th)]); }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu);
      const om = 2 * Math.PI * S.f, th = om * S.ts, A = S.A * 1e-4, em = S.N * S.B * A * om, e = em * Math.sin(th), out = S.dc ? Math.abs(e) : e, phi = S.B * A * Math.cos(th);
      const cx = w * 0.5, cy = Math.max(90, hu * 0.34), a = Math.min(w * 0.16, 60 + Math.sqrt(S.A) * 5) * Math.min(1, k * 1.1), hc = Math.min(hu * 0.32, 150 * k + 20);
      poles(g, cx - a - 22 * k, cx + a + 22 * k, cy, 60 * k + 10, hc * 1.25, k);
      rotor(g, cx, cy, a, hc, th, S.N / 150, Math.sin(th) * clamp(em / 5, 0.3, 1), k);
      // rings / commutator under the coil
      const ry = cy + hc / 2 + 34 * k, rr = 22 * k + 6;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy + hc / 2); g.lineTo(cx, ry + (S.dc ? 0 : 18 * k)); g.stroke();
      if (!S.dc) { for (const dy of [0, 18 * k]) { g.beginPath(); g.ellipse(cx, ry + dy, rr, 7 * k + 2, 0, 0, 7); g.strokeStyle = '#d97706'; g.lineWidth = 4; g.stroke(); } }
      else { g.beginPath(); g.ellipse(cx, ry, rr, 9 * k + 3, 0, 0, 7); g.strokeStyle = '#d97706'; g.lineWidth = 5; g.stroke(); const gx = rr * Math.sin(th); g.strokeStyle = '#0b1022'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + gx, ry - 12); g.lineTo(cx + gx, ry + 12); g.moveTo(cx - gx, ry - 12); g.lineTo(cx - gx, ry + 12); g.stroke(); }
      H.text(g, S.dc ? 'مبادل (حلقة مشقوقة)' : 'حلقتا انزلاق', cx, ry + (S.dc ? 9 * k + 3 : 25 * k + 7) + 12, { s: fs(k, 12), c: '#fbbf24' });
      // brushes + load
      const by = ry + (S.dc ? 0 : 9 * k), ly = Math.min(hu - 40 * k, by + 80 * k), lx = cx - 120 * k - 30, vx = cx + 120 * k + 30;
      g.fillStyle = '#475569'; g.fillRect(cx - rr - 14, by - 6, 12, 12); g.fillRect(cx + rr + 2, by - 6, 12, 12);
      line(g, [[cx - rr - 14, by], [lx, by], [lx, ly]], '#a5b4fc', 2); line(g, [[cx + rr + 14, by], [vx, by], [vx, ly]], '#a5b4fc', 2);
      const gr = clamp(34 * k, 26, 40);
      lamp(g, lx, ly + 4, 14 * k + 4, (out / Math.max(em, 1e-9)) ** 2 * clamp(em / 15, 0.15, 1.2), '255,214,102');
      H.text(g, 'مصباح', lx, ly + 34 * k + 10, { s: fs(k, 12), c: '#fde68a' });
      galv(g, vx, ly + 8, gr, out / Math.max(em, 1e-9) * 0.95, 'فولطميتر', fmt(out, 'V'), k);
      g.save(); g.setLineDash([3, 4]); line(g, [[lx, ly + 4 + 18 * k + 6], [lx, ly + 40 * k + 18], [vx, ly + 40 * k + 18], [vx, ly + 8 + gr * 0.5]], '#64748b', 1.5); g.restore();
      // angle indicator
      const deg = ((th * 180 / Math.PI) % 360 + 360) % 360;
      H.text(g, `θ = ${deg.toFixed(0)}°   Φ = ${fmt(phi, 'Wb')}   ε = ${fmt(out, 'V')}`, cx, Math.max(22, cy - hc * 0.62 - 26 * k), { s: fs(k, 14), c: '#fde68a', dir: 'ltr' });
      if (sl() < 1) H.text(g, `⏱ عرض بطيء ×${(1 / sl()).toFixed(0)}`, 12, hu - 12, { s: 11, c: '#94a3b8', a: 'left' });
      M.em.textContent = fmt(em, 'V'); M.e.textContent = fmt(out, 'V'); M.eff.textContent = S.dc ? fmt(2 * em / Math.PI, 'V') : fmt(em / Math.SQRT2, 'V');
      M.phi.textContent = fmt(phi, 'Wb'); M.th.textContent = deg.toFixed(0) + '°'; M.w.textContent = om.toFixed(om >= 100 ? 0 : 1) + ' rad/s';
      drawRoll(G, roll, S.ts, [{ i: 1, c: '#facc15', lab: 'ε (V)' }, { i: 2, c: '#60a5fa', lab: 'Φ (نسبي)', norm: 1, dash: [5, 4] }], { yl: 'ε (V)', xl: 't (s)', y0: S.dc ? -em * 0.25 : -em * 1.15, y1: em * 1.15 + 1e-9 });
      const sN = Math.abs(Math.sin(th)), par = sN > 0.92, per = sN < 0.2;
      cap((par ? 'مستوي الملف <b>موازٍ</b> للمجال الآن: الفيض صفر لكن جانبا الملف يقطعان خطوط الفيض عمودياً بأقصى معدل ← <b>ε عظمى</b>. ' : per ? 'مستوي الملف <b>عمودي</b> على المجال الآن: الفيض أعظم لكن جانبا الملف يتحركان موازيين للخطوط ← <b>ε = صفر</b>. ' : 'الملف يدور بقوة خارجية (طاقة ميكانيكية) فيتغير الفيض الذي يخترقه ← تتولد <b><bdi dir="ltr">ε = NBAω sinωt</bdi></b>. ')
        + (S.dc ? 'المبادل يجعل الإخراج <b>باتجاه واحد</b> (تيار مستمر نابض).' : 'حلقتا الانزلاق تنقلان الإخراج كما هو: <b>تيار متناوب</b> يعكس اتجاهه كل نصف دورة.'));
    }
    return { step, draw };
  }

  // =====================================================================================  DC motor with back emf
  function motor(api, ui, pre) {
    const cap = capper(api);
    const S = { V: clamp(+P(pre, 'V', 12), 0, 24), load: clamp(+P(pre, 'load', 0.2), 0, 1), on: true, w: 0, ang: 0.3, t: 0, I: 0, gr: 't' };
    const kk = 0.05, Ra = 1.0, J = 4e-3, b = 2e-5, TL = 0.4;
    const roll = Roll(6);
    ui.slider('الفولطية الموضوعة V', 0, 24, 0.5, S.V, v => v.toFixed(1) + ' V', v => { S.V = v; });
    ui.slider('الحمل (عزم مقاوم)', 0, 1, 0.01, S.load, v => (v * TL).toFixed(2) + ' N·m', v => { S.load = v; });
    const r = ui.row();
    const bOn = ui.button(r, '', '', () => { S.on = !S.on; sync(); });
    ui.select('الرسم البياني', [['t', 'I و ω مع الزمن'], ['iw', 'التيار مقابل السرعة']], 't', v => { S.gr = v; });
    function sync() { bOn.textContent = S.on ? '⏻ افصل المفتاح' : '⏻ شغّل المحرك'; bOn.className = 'ph-btn wide ' + (S.on ? 'warn' : 'go'); }
    sync();
    const M = ui.meters([['I', 'التيار I = (V−εb)/R'], ['eb', 'ε المضادة = kω'], ['rpm', 'سرعة الدوران'], ['tq', 'عزم المحرك τ = kI'], ['pi', 'القدرة المجهزة VI'], ['pm', 'القدرة الميكانيكية εb·I']]);
    const G = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> متى يكون تيار المحرك أعظم؟ ← <b>لحظة بدء التشغيل</b> لأن النواة ساكنة فتكون القوة الدافعة المضادة صفراً: I = V/R. ومع ازدياد سرعة الدوران تزداد ε<sub>back</sub> فيقل التيار. زيادة الحمل تبطئ المحرك ← تقل ε<sub>back</sub> ← يزداد التيار. (k = 0.05 V·s/rad ، R = 1 Ω)');
    function step(dt) {
      S.t += dt; const n = 10, h = dt / n;
      for (let i = 0; i < n; i++) {
        const V = S.on ? S.V : 0; let I = S.on ? (V - kk * S.w) / Ra : 0; const tq = kk * I, tl = S.load * TL;
        let net = tq - b * S.w; if (S.w > 1e-6) net -= tl; else if (Math.abs(tq) <= tl) net = 0; else net -= Math.sign(tq) * tl;
        S.w = Math.max(0, S.w + net / J * h); S.I = I;
      }
      S.ang += S.w * dt * 0.03; roll.push(S.t, [S.I, S.w * 60 / (2 * Math.PI) / 100]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu);
      const eb = kk * S.w, I = S.I, rpm = S.w * 60 / (2 * Math.PI);
      const cx = w * 0.5, cy = Math.max(90, hu * 0.34), a = Math.min(w * 0.15, 90 * k + 10), hc = Math.min(hu * 0.32, 150 * k + 20);
      poles(g, cx - a - 22 * k, cx + a + 22 * k, cy, 60 * k + 10, hc * 1.25, k);
      const dirc = I > 0.01 ? -clamp(I / 6, 0.3, 1) : 0; // commutator: left side current always up
      rotor(g, cx, cy, a, hc, S.ang, 3, Math.sin(S.ang) >= 0 ? dirc : -dirc, k);
      // force arrows (couple)
      if (I > 0.05) { const s = Math.sin(S.ang), xa = cx - a * s, xb = cx + a * s; if (Math.abs(xb - xa) > 8) { H.text(g, 'F⊗', Math.min(xa, xb) - 18, cy - hc * 0.36, { s: fs(k, 13), c: '#f472b6', dir: 'ltr' }); H.text(g, 'F⊙', Math.max(xa, xb) + 18, cy - hc * 0.36, { s: fs(k, 13), c: '#f472b6', dir: 'ltr' }); } }
      // commutator + brushes
      const ry = cy + hc / 2 + 34 * k, rr = 22 * k + 6;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy + hc / 2); g.lineTo(cx, ry); g.stroke();
      g.beginPath(); g.ellipse(cx, ry, rr, 9 * k + 3, 0, 0, 7); g.strokeStyle = '#d97706'; g.lineWidth = 5; g.stroke(); const gx = rr * Math.sin(S.ang); g.strokeStyle = '#0b1022'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + gx, ry - 12); g.lineTo(cx + gx, ry + 12); g.moveTo(cx - gx, ry - 12); g.lineTo(cx - gx, ry + 12); g.stroke();
      g.fillStyle = '#475569'; g.fillRect(cx - rr - 14, ry - 6, 12, 12); g.fillRect(cx + rr + 2, ry - 6, 12, 12);
      H.text(g, 'المبادل', cx, ry + 24 * k + 4, { s: fs(k, 12), c: '#fbbf24' });
      // battery, switch, ammeter
      const ly = Math.min(hu - 46 * k, ry + 90 * k), lx = cx - 130 * k - 30, vx = cx + 130 * k + 30, gr = clamp(34 * k, 26, 40);
      line(g, [[cx - rr - 14, ry], [lx, ry], [lx, ly]], '#a5b4fc', 2); line(g, [[cx + rr + 14, ry], [vx, ry], [vx, ly - gr * 0.95]], '#a5b4fc', 2);
      line(g, [[lx, ly], [cx - 40 * k, ly]], '#a5b4fc', 2); line(g, [[cx + 12, ly], [vx - gr, ly]], '#a5b4fc', 2);
      battery(g, cx - 40 * k + 14, ly, k, S.V.toFixed(1) + ' V');
      swDraw(g, cx - 40 * k + 28, ly, cx + 12, S.on);
      galv(g, vx, ly, gr, I / 24, 'أميتر', fmt(I, 'A'), k, true);
      H.text(g, `εback = kω = ${eb.toFixed(2)} V   |   V = ${S.V.toFixed(1)} V`, cx, Math.max(22, cy - hc * 0.62 - 26 * k), { s: fs(k, 14), c: '#fde68a', dir: 'ltr' }); H.text(g, 'القوة الدافعة المضادة تعاكس الفولطية الموضوعة', cx, Math.max(40, cy - hc * 0.62 - 6 * k), { s: fs(k, 12), c: '#cbd5ff' });
      H.text(g, '⏱ الدوران معروض مبطأً', 12, hu - 12, { s: 11, c: '#94a3b8', a: 'left' });
      const tq = kk * I, pin = S.V * I * (S.on ? 1 : 0), pm = eb * I;
      M.I.textContent = fmt(I, 'A'); M.eb.textContent = fmt(eb, 'V'); M.rpm.textContent = rpm.toFixed(0) + ' rpm'; M.tq.textContent = fmt(tq, 'N·m'); M.pi.textContent = fmt(pin, 'W'); M.pm.textContent = fmt(pm, 'W');
      if (S.gr === 't') drawRoll(G, roll, S.t, [{ i: 1, c: '#4ade80', lab: 'I (A)' }, { i: 2, c: '#60a5fa', lab: 'rpm/100' }], { yl: 'I , rpm/100', pos: 1, min: 1 });
      else {
        const wmax = Math.max(24 / kk, 1), imax = Math.max(1, S.V / Ra) * 1.1;
        const Pl = H.plot(G, { x0: 0, x1: wmax * 60 / (2 * Math.PI), y0: 0, y1: imax, xl: 'rpm', yl: 'I (A)', xt: [1000, 2000, 3000, 4000] });
        line(Pl.g, [[Pl.X(0), Pl.Y(S.V / Ra)], [Pl.X(S.V / kk * 60 / (2 * Math.PI)), Pl.Y(0)]], '#4ade80', 2.2);
        Pl.g.fillStyle = '#fff'; Pl.g.beginPath(); Pl.g.arc(Pl.X(rpm), Pl.Y(clamp(I, 0, imax)), 5, 0, 7); Pl.g.fill();
        H.text(Pl.g, 'I = (V − kω)/R', Pl.X(wmax * 30 / (2 * Math.PI)), Pl.Y(imax * 0.8), { s: 11, c: '#4ade80', dir: 'ltr' });
      }
      if (!S.on) cap(S.w > 1 ? 'فُصل المصدر: لا تيار ولا عزم، فيتباطأ المحرك بفعل الحمل والاحتكاك.' : 'المحرك متوقف. اضغط <b>شغّل المحرك</b> وراقب قفزة التيار لحظة البدء.');
      else if (S.V < 0.1) cap('الفولطية الموضوعة صفر ← لا تيار ← لا عزم.');
      else if (rpm < 30 && S.load * TL >= kk * S.V / Ra) cap(`<b>المحرك متوقف (مُحمَّل أكثر من طاقته)</b>: عزم البدء <bdi dir="ltr">kV/R = ${(kk * S.V / Ra).toFixed(2)} N·m</bdi> أصغر من عزم الحمل، فالنواة ساكنة و ε<sub>back</sub> = 0 والتيار أعظم <bdi dir="ltr">I = V/R = ${(S.V / Ra).toFixed(1)} A</bdi> — يسخن الملف وقد يحترق!`);
      else if (eb < 0.6 * S.V) cap(`<b>بدء التشغيل</b>: النواة بطيئة ← القوة الدافعة المضادة صغيرة ← التيار <b>كبير</b> (<bdi dir="ltr">I = (V − ε<sub>back</sub>)/R = ${I.toFixed(1)} A</bdi>). ومع تسارع الدوران تزداد ε<sub>back</sub> فيقل التيار.`);
      else cap(`الحالة المستقرة: <bdi dir="ltr">ε<sub>back</sub> = ${eb.toFixed(1)} V</bdi> قريبة من V، فالتيار <b>صغير</b> (${I.toFixed(2)} A) يكفي فقط لموازنة عزم الحمل. زد الحمل ← تقل السرعة ← تقل ε<sub>back</sub> ← يزداد التيار.`);
    }
    return { step, draw };
  }

  // =====================================================================================  transformer
  function trans(api, ui, pre) {
    const cap = capper(api);
    const S = { Np: clamp(+P(pre, 'Np', 500), 50, 1000), Ns: clamp(+P(pre, 'Ns', 100), 10, 2000), Vp: clamp(+P(pre, 'Vp', 220), 0, 240), dc: !!P(pre, 'dc', false), RL: 50, ph: 0, t: 0, closed: true, tsw: 0 };
    const roll = Roll(5), TAU = 0.45, TAU2 = 0.12;
    const Rp = () => 0.5 + 0.01 * S.Np;
    ui.slider('عدد لفات الابتدائي Np', 50, 1000, 10, S.Np, v => v + ' لفة', v => { S.Np = v; });
    ui.slider('عدد لفات الثانوي Ns', 10, 2000, 10, S.Ns, v => v + ' لفة', v => { S.Ns = v; });
    ui.slider('فولطية الابتدائي Vp', 0, 240, 1, S.Vp, v => v + ' V', v => { S.Vp = v; });
    ui.slider('مقاومة الحمل في الثانوي', 5, 500, 5, S.RL, v => v + ' Ω', v => { S.RL = v; });
    let bS = null;
    ui.select('نوع مصدر الابتدائي', [['ac', 'متناوب 50 Hz (AC)'], ['dc', 'مستمر (DC) بطارية']], S.dc ? 'dc' : 'ac', v => { S.dc = v === 'dc'; S.closed = true; S.tsw = 0; roll.clear(); sync(); });
    bS = ui.button(null, '', 'wide', () => { S.closed = !S.closed; S.tsw = 0; sync(); });
    function sync() { if (!bS) return; bS.textContent = S.closed ? 'افتح مفتاح الابتدائي' : 'أغلق مفتاح الابتدائي'; bS.style.display = S.dc ? '' : 'none'; }
    sync();
    const M = ui.meters([['vs', 'فولطية الثانوي Vs'], ['r', 'نسبة التحويل Ns/Np'], ['ip', 'تيار الابتدائي Ip'], ['is', 'تيار الثانوي Is'], ['p', 'القدرة (Pp = Ps مثالياً)'], ['ty', 'نوع المحولة']]);
    const G = ui.graph();
    ui.note('<b>تذكّر:</b> Vs/Vp = Ns/Np و Is/Ip = Np/Ns (للمحولة المثالية Pp = Ps). الرافعة (Ns &gt; Np) ترفع الفولطية وتخفض التيار، والخافضة بالعكس. <b>علل:</b> لا تعمل المحولة بالتيار المستمر؟ ← لأن التيار المستمر الثابت يولد فيضاً <b>ثابتاً</b> في القلب فلا يتولد في الثانوي ε محتثة (إلا لحظتي الإغلاق والفتح). وقلبها من صفائح معزولة لتقليل التيارات الدوامة.');
    function vsDC() { const r = S.Ns / S.Np; return S.closed ? S.Vp * r * Math.exp(-S.tsw / TAU) : -S.Vp * r * 2.5 * Math.exp(-S.tsw / TAU2) * (S.tsw < 30 ? 1 : 0); }
    function step(dt) {
      S.t += dt; S.ph += dt * 2 * Math.PI * 0.8; S.tsw += dt;
      if (S.dc) roll.push(S.t, [vsDC(), S.closed ? S.Vp / Rp() * (1 - Math.exp(-S.tsw / TAU)) : (S.Vp / Rp()) * Math.exp(-S.tsw / TAU2)]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu);
      const r = S.Ns / S.Np, Vs = S.Vp * r, Is = S.dc ? 0 : Vs / S.RL, Ip = S.dc ? (S.closed ? S.Vp / Rp() * (1 - Math.exp(-S.tsw / TAU)) : S.Vp / Rp() * Math.exp(-S.tsw / TAU2)) : Is * r;
      const inst = S.dc ? vsDC() : Vs * Math.SQRT2 * Math.sin(S.ph);
      const flux = S.dc ? (S.closed ? 1 - Math.exp(-S.tsw / TAU) : Math.exp(-S.tsw / TAU2)) * (S.Vp > 0 ? 1 : 0) : -Math.cos(S.ph) * (S.Vp > 0 ? 1 : 0);
      // core
      const cx = w * 0.5, cy = Math.max(110, hu * 0.42), cw = Math.min(w * (w < 640 ? 0.5 : 0.42), 380 * k + (w < 640 ? 60 : 0)), ch = Math.min(hu * 0.55, 260 * k + 30), th = 26 * k + 8;
      g.fillStyle = '#4b5563'; g.fillRect(cx - cw / 2, cy - ch / 2, cw, ch); g.fillStyle = '#0d1430'; g.fillRect(cx - cw / 2 + th, cy - ch / 2 + th, cw - 2 * th, ch - 2 * th);
      g.strokeStyle = 'rgba(148,163,184,.35)'; g.lineWidth = 1; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(cx - cw / 2, cy - ch / 2 + i * ch / 6); g.lineTo(cx - cw / 2 + th, cy - ch / 2 + i * ch / 6); g.stroke(); }
      H.text(g, 'قلب من صفائح الحديد المعزولة', cx, cy - ch / 2 - 14, { s: fs(k, 12), c: '#9ca3af' });
      // flux arrows around core (clockwise when flux>0)
      const fa = Math.abs(flux); if (fa > 0.03) { g.save(); g.globalAlpha = 0.25 + 0.7 * fa; const d = flux > 0 ? 1 : -1, yT = cy - ch / 2 + th / 2, yB = cy + ch / 2 - th / 2, xL = cx - cw / 2 + th / 2, xR = cx + cw / 2 - th / 2; H.arrow(g, cx - d * 30, yT, cx + d * 30, yT, '#60a5fa', 3, 9); H.arrow(g, cx + d * 30, yB, cx - d * 30, yB, '#60a5fa', 3, 9); H.text(g, 'Φ', cx, yT + th * 0.9 + 6, { s: fs(k, 14), c: '#93c5fd', dir: 'ltr' }); void xL; void xR; g.restore(); }
      // coils
      const coil = (x, n, col, lab) => { const nv = clamp(Math.round(n / 40), 4, 28), y0 = cy - ch * 0.32, y1 = cy + ch * 0.32; g.strokeStyle = col; g.lineWidth = 2.5; for (let i = 0; i < nv; i++) { const y = y0 + (y1 - y0) * (i + 0.5) / nv; g.beginPath(); g.ellipse(x, y, th * 0.85, clamp((y1 - y0) / nv * 0.42, 2, th * 0.35), 0, 0, 7); g.stroke(); } H.text(g, lab, x, y1 + 18, { s: fs(k, 12), c: col, dir: 'ltr' }); return [y0, y1]; };
      const xP = cx - cw / 2 + th / 2, xS = cx + cw / 2 - th / 2;
      const nar = w < 640; const [p0, p1] = coil(xP, S.Np, '#f59e0b', (nar ? '' : 'الابتدائي ') + 'Np = ' + S.Np);
      const [s0, s1] = coil(xS, S.Ns, '#34d399', (nar ? '' : 'الثانوي ') + 'Ns = ' + S.Ns);
      // primary source
      const sx = Math.max(40, cx - cw / 2 - 90 * k - 20);
      line(g, [[xP - th, p0], [sx, p0], [sx, cy - 30]], '#a5b4fc', 2); line(g, [[xP - th, p1], [sx, p1], [sx, cy + 30]], '#a5b4fc', 2);
      if (!S.dc) { g.beginPath(); g.arc(sx, cy, 24, 0, 7); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = '#fde68a'; g.lineWidth = 2; g.stroke(); g.beginPath(); for (let i = 0; i <= 20; i++) { const xx = sx - 13 + i * 1.3, yy = cy - 7 * Math.sin(i / 20 * 2 * Math.PI); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); line(g, [[sx, cy - 30], [sx, cy - 24]], '#a5b4fc', 2); line(g, [[sx, cy + 24], [sx, cy + 30]], '#a5b4fc', 2); }
      else { battery(g, sx, cy - 14, k, '', true); line(g, [[sx, cy - 30], [sx, cy - 21]], '#a5b4fc', 2); line(g, [[sx, cy - 9], [sx, cy + 6]], '#a5b4fc', 2); g.fillStyle = '#e2e8f0'; g.beginPath(); g.arc(sx, cy + 6, 3.5, 0, 7); g.arc(sx, cy + 30, 3.5, 0, 7); g.fill(); g.strokeStyle = '#e2e8f0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(sx, cy + 30); g.lineTo(S.closed ? sx : sx + 16, S.closed ? cy + 6 : cy + 12); g.stroke(); H.text(g, 'مفتاح', sx - 30, cy + 18, { s: fs(k, 11), c: '#e2e8f0' }); }
      H.text(g, S.dc ? 'Vp = ' + S.Vp + ' V (DC)' : 'Vp = ' + S.Vp + ' V ~', sx, cy + 52, { s: fs(k, 13), c: '#fde68a', dir: 'ltr' });
      // secondary load lamp
      const lx = Math.min(w - 40, cx + cw / 2 + 90 * k + 20);
      line(g, [[xS + th, s0], [lx, s0], [lx, cy - 20]], '#a5b4fc', 2); line(g, [[xS + th, s1], [lx, s1], [lx, cy + 20]], '#a5b4fc', 2);
      const vsr = S.dc ? Math.abs(inst) / Math.SQRT2 : Vs; lamp(g, lx, cy, 16 * k + 5, clamp(vsr / 120, 0, 1.3) * (S.dc ? 1 : 0.85 + 0.15 * Math.abs(Math.sin(S.ph))), '255,214,102');
      H.text(g, 'Vs = ' + fmt(S.dc ? inst : Vs, 'V'), lx, cy + 44, { s: fs(k, 13), c: '#86efac', dir: 'ltr' });
      if (!S.dc) H.text(g, S.Ns > S.Np ? 'محولة رافعة ⬆' : S.Ns < S.Np ? 'محولة خافضة ⬇' : 'نسبة 1:1', cx, cy, { s: fs(k, 15), c: '#facc15' });
      else H.text(g, Math.abs(inst) > 0.5 ? 'نبضة لحظية!' : 'لا إخراج', cx, cy, { s: fs(k, 15), c: Math.abs(inst) > 0.5 ? '#facc15' : '#fca5a5' });
      // meters
      M.vs.textContent = S.dc ? fmt(inst, 'V') : fmt(Vs, 'V'); M.r.textContent = r.toFixed(3); M.ip.textContent = fmt(Ip, 'A'); M.is.textContent = fmt(Is, 'A'); M.p.textContent = S.dc ? fmt(S.closed ? Ip * Ip * Rp() : 0, 'W') : fmt(Vs * Is, 'W');
      M.ty.textContent = S.Ns > S.Np ? 'رافعة' : S.Ns < S.Np ? 'خافضة' : '1:1';
      // graph
      if (!S.dc) {
        const vm = Math.max(S.Vp, Vs, 1) * Math.SQRT2 * 1.1;
        const Pl = H.plot(G, { x0: 0, x1: 40, y0: -vm, y1: vm, xl: 't (ms)', yl: 'v (V)', xt: [10, 20, 30] });
        const cur = [], sec = []; for (let i = 0; i <= 200; i++) { const tm = i / 200 * 40; cur.push([Pl.X(tm), Pl.Y(S.Vp * Math.SQRT2 * Math.sin(2 * Math.PI * 50 * tm / 1000))]); sec.push([Pl.X(tm), Pl.Y(Vs * Math.SQRT2 * Math.sin(2 * Math.PI * 50 * tm / 1000))]); }
        line(Pl.g, cur, '#f59e0b', 2); line(Pl.g, sec, '#34d399', 2.2);
        const tc = ((S.ph / (2 * Math.PI)) % 2) * 20; Pl.g.strokeStyle = 'rgba(255,255,255,.5)'; Pl.g.beginPath(); Pl.g.moveTo(Pl.X(tc), Pl.Y(-vm)); Pl.g.lineTo(Pl.X(tc), Pl.Y(vm)); Pl.g.stroke();
        H.text(Pl.g, 'vp', Pl.f.w - 10, 24, { s: 11, c: '#f59e0b', a: 'right', dir: 'ltr' }); H.text(Pl.g, 'vs', Pl.f.w - 10, 38, { s: 11, c: '#34d399', a: 'right', dir: 'ltr' });
      } else drawRoll(G, roll, S.t, [{ i: 1, c: '#34d399', lab: 'vs (V)' }, { i: 2, c: '#f59e0b', lab: 'ip (نسبي)', norm: 1, dash: [5, 4] }], { yl: 'vs (V)', min: Math.max(1, S.Vp * r) });
      if (!S.dc) cap(`التيار المتناوب في الابتدائي يولد في القلب <b>فيضاً متغيراً</b> يخترق الثانوي فتتولد فيه ε محتثة: <bdi dir="ltr">Vs = Vp·Ns/Np = ${S.Vp} × ${S.Ns}/${S.Np} = <b>${Vs.toFixed(1)} V</b></bdi>. ولأن القدرة محفوظة تقريباً فإن ${S.Ns > S.Np ? 'رفع الفولطية يخفض التيار' : 'خفض الفولطية يرفع التيار'}: <bdi dir="ltr">Ip = ${fmt(Ip, 'A')}</bdi> ، <bdi dir="ltr">Is = ${fmt(Is, 'A')}</bdi>.`);
      else if (Math.abs(inst) > 0.5) cap(S.closed ? 'لحظة <b>إغلاق</b> المفتاح: تيار الابتدائي ينمو فيتزايد الفيض ← نبضة فولطية في الثانوي تتلاشى بسرعة.' : 'لحظة <b>فتح</b> المفتاح: الفيض يتلاشى بسرعة ← نبضة معاكسة في الثانوي.');
      else cap(S.closed ? `<b>تيار مستمر ثابت</b> ← فيض ثابت في القلب (<bdi dir="ltr">ΔΦ/Δt = 0</bdi>) ← <b>لا تتولد ε في الثانوي</b> والمصباح مطفأ، بينما يمر في الابتدائي تيار كبير <bdi dir="ltr">V/R = ${fmt(Ip, 'A')}</bdi> يسخّن الملف (مقاومته صغيرة). لذا لا تعمل المحولة بالتيار المستمر.` : 'المفتاح مفتوح: لا تيار ولا فيض. أغلق المفتاح وراقب النبضة اللحظية في الثانوي.');
    }
    return { step, draw };
  }

  // =====================================================================================  mutual induction
  function mutual(api, ui, pre) {
    const cap = capper(api);
    let sw = P(pre, 'sw', 'on'); if (['on', 'off', 'ac'].indexOf(sw) < 0) sw = 'on';
    const S = { V: 6, core: true, ac: sw === 'ac', closed: sw === 'off', i1: 0, di: 0, t: 0, auto: sw === 'on' ? 0.5 : sw === 'off' ? 0.9 : -1, i2: 0 };
    const R1 = 3, R2 = 25, f = 0.5;
    const L1 = () => (S.core ? 2.0 : 0.3), Mm = () => (S.core ? 1.4 : 0.08);
    if (sw === 'off') S.i1 = S.V / R1;
    const r1 = Roll(6), r2 = Roll(6);
    const row = ui.row();
    const bSw = ui.button(row, '', '', () => { S.ac = false; S.closed = !S.closed; S.auto = -1; sync(); });
    const bAC = ui.button(row, '', '', () => { S.ac = !S.ac; S.closed = S.ac; S.auto = -1; sync(); });
    const bC = ui.button(null, '', 'gold wide', () => { S.core = !S.core; sync(); });
    ui.slider('فولطية مصدر الابتدائي', 1, 12, 0.5, S.V, v => v.toFixed(1) + ' V', v => { S.V = v; });
    function sync() { bSw.textContent = S.ac ? 'مصدر مستمر + مفتاح' : S.closed ? '⏏ افتح المفتاح' : '⏎ أغلق المفتاح'; bSw.className = 'ph-btn ' + (!S.ac && S.closed ? 'on' : ''); bAC.textContent = S.ac ? '∿ المصدر متناوب (AC)' : '∿ استعمل مصدراً متناوباً'; bAC.className = 'ph-btn ' + (S.ac ? 'on' : ''); bC.textContent = S.core ? 'الحلقة من الحديد المطاوع (استبدلها بحلقة غير مغناطيسية)' : 'حلقة غير مغناطيسية (أعد حلقة الحديد)'; }
    sync();
    const M = ui.meters([['i1', 'تيار الابتدائي I1'], ['d', 'المعدل ΔI1/Δt'], ['e2', 'ε2 = −M ΔI1/Δt'], ['i2', 'تيار الثانوي I2'], ['M', 'معامل الحث المتبادل M', 1]]);
    const G1 = ui.graph(), G2 = ui.graph();
    ui.note('<b>تجربة فراداي (نشاط وزاري):</b> لحظة <b>إغلاق</b> المفتاح ينحرف مؤشر الكلفانوميتر إلى جهة، ثم <b>يعود إلى الصفر</b> رغم بقاء المفتاح مغلقاً (لثبوت التيار ← ثبوت الفيض)، ولحظة <b>فتح</b> المفتاح ينحرف إلى الجهة المعاكسة. مع المصدر المتناوب يتذبذب المؤشر باستمرار. القلب الحديدي يزيد الاقتران فيزداد M.');
    function step(dt) {
      S.t += dt;
      if (S.auto > 0) { S.auto -= dt; if (S.auto <= 0) { S.closed = !S.closed; S.auto = -1; sync(); } }
      const n = 20, h = dt / n; let d = 0;
      for (let i = 0; i < n; i++) {
        let di;
        if (S.ac) di = (S.V * Math.SQRT2 * Math.sin(2 * Math.PI * f * S.t) - R1 * S.i1) / L1();
        else if (S.closed) di = (S.V - R1 * S.i1) / L1();
        else di = -(R1 * 12) * S.i1 / L1();
        S.i1 += di * h; d += di / n;
      }
      S.di = d; S.i2 = -Mm() * d / R2;
      r1.push(S.t, [S.i1]); r2.push(S.t, [S.i2 * 1000]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      // Faraday's iron ring (book figure 10): primary coil + battery + switch on the left, secondary coil + galvanometer on the right
      const hu = h - capHeight(api), k = K(w, hu), e2 = -Mm() * S.di, i1n = clamp(Math.abs(S.i1) / 2, 0, 1);
      const cx = w * 0.5, cy = Math.max(150, hu * 0.46), R = Math.min(hu * 0.22, w * 0.15), rw = R * 0.26;
      // ring
      g.save(); g.lineWidth = 2 * rw; if (S.core) { const rg = g.createRadialGradient(cx, cy, R - rw, cx, cy, R + rw); rg.addColorStop(0, '#1f2937'); rg.addColorStop(0.35, '#9ca3af'); rg.addColorStop(0.6, '#6b7280'); rg.addColorStop(1, '#111827'); g.strokeStyle = rg; } else g.strokeStyle = 'rgba(148,163,184,.12)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      g.lineWidth = 1.2; g.strokeStyle = 'rgba(226,232,240,.35)'; g.beginPath(); g.arc(cx, cy, R + rw, 0, 7); g.stroke(); g.beginPath(); g.arc(cx, cy, R - rw, 0, 7); g.stroke(); g.restore();
      // magnetic flux circulating inside the ring
      if (i1n > 0.01) { g.save(); g.globalAlpha = 0.25 + 0.7 * i1n * (S.core ? 1 : 0.35); const n = 18, ph0 = S.fl = (S.fl || 0) + 0.02 * Math.sign(S.i1);
        const sg = Math.sign(S.i1) || 1; g.lineCap = 'round';
        for (const rr of [R - rw * 0.55, R, R + rw * 0.55]) { g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.setLineDash([]); g.strokeStyle = 'rgba(120,200,255,.18)'; g.lineWidth = 7; g.stroke(); g.strokeStyle = 'rgba(140,210,255,.8)'; g.lineWidth = 1.5; g.stroke();
          g.strokeStyle = 'rgba(240,250,255,.95)'; g.lineWidth = 2.6; g.setLineDash([2, 30]); g.lineDashOffset = -sg * (ph0 * 600) % 32; g.stroke(); }
        g.setLineDash([]); for (let i = 0; i < 6; i++) { const a = ph0 + i * Math.PI / 3, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), tx = -Math.sin(a) * sg, ty = Math.cos(a) * sg; H.arrow(g, x - tx * 5, y - ty * 5, x + tx * 7, y + ty * 7, '#e0f2fe', 2, 7); }
        void n; g.restore(); H.text(g, 'الفيض Φ', cx, cy, { s: fs(k, 13), c: '#93c5fd' }); }
      // windings
      const wind = (a0, a1, n, back, front) => { const out = []; for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + 0.5) / n, c = Math.cos(a), s = Math.sin(a); out.push(a);
        const x0 = cx + (R - rw * 1.25) * c, y0 = cy + (R - rw * 1.25) * s, x1 = cx + (R + rw * 1.25) * c, y1 = cy + (R + rw * 1.25) * s, P = COILPAL[front];
        const gr = g.createLinearGradient(x0 - s * 4, y0 + c * 4, x0 + s * 4, y0 - c * 4); gr.addColorStop(0, P[0]); gr.addColorStop(0.45, P[1]); gr.addColorStop(0.7, P[2]); gr.addColorStop(1, P[3]);
        const lw = Math.max(4, (a1 - a0) / n * R * 0.75), on = back;
        if (on > 0.03) { g.strokeStyle = `rgba(${P[4]},${0.3 * on})`; g.lineWidth = lw * 2.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
        g.lineCap = 'round'; g.strokeStyle = gr; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.lineCap = 'butt'; } return out; };
      const A = Math.PI, aP0 = A - 0.62, aP1 = A + 0.62, aS0 = -0.62, aS1 = 0.62;
      wind(aP0, aP1, 11, i1n, 'gold'); wind(aS0, aS1, 14, clamp(Math.abs(S.i2) / 0.15, 0, 1), 'copper');
      const pt = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      H.text(g, w < 640 ? 'الابتدائي' : 'الملف الابتدائي', cx - R - rw - fs(k, 8), cy - R * 0.95, { s: fs(k, 13), c: '#fbbf24' });
      H.text(g, w < 640 ? 'الثانوي' : 'الملف الثانوي', cx + R + rw + fs(k, 8), cy - R * 0.95, { s: fs(k, 13), c: '#34d399' });
      H.text(g, S.core ? 'حلقة مقفلة من الحديد المطاوع' : 'حلقة بلا حديد (اقتران ضعيف)', cx, cy + R + rw + fs(k, 16), { s: fs(k, 12), c: '#9ca3af' });
      // primary circuit (left): battery vertical on the left wire, switch on the top wire
      const [pxT, pyT] = pt(aP0 + 0.05, R + rw * 1.25), [pxB, pyB] = pt(aP1 - 0.05, R + rw * 1.25);
      const xl = Math.max(30, cx - R - rw - 150 * k), yT = Math.max(56, cy - R - rw - 40 * k), yB = cy + R + rw + 44 * k;
      line(g, [[pxT, pyT], [pxT, yT], [xl + (pxT - xl) * 0.62, yT]], '#a5b4fc', 2);
      if (S.ac) { line(g, [[xl + (pxT - xl) * 0.3, yT], [xl, yT], [xl, cy - 22]], '#a5b4fc', 2); line(g, [[xl + (pxT - xl) * 0.3, yT], [xl + (pxT - xl) * 0.62, yT]], '#a5b4fc', 2); g.beginPath(); g.arc(xl, cy, 20, 0, 7); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = '#fde68a'; g.lineWidth = 2; g.stroke(); H.text(g, '~', xl, cy, { s: 20, c: '#fde68a', dir: 'ltr' }); line(g, [[xl, cy + 20], [xl, yB], [pxB, yB], [pxB, pyB]], '#a5b4fc', 2); }
      else { swDraw(g, xl + (pxT - xl) * 0.3, yT, xl + (pxT - xl) * 0.62, S.closed); line(g, [[xl + (pxT - xl) * 0.3, yT], [xl, yT], [xl, cy - 10]], '#a5b4fc', 2); battery(g, xl, cy, k, '', true); line(g, [[xl, cy + 6], [xl, yB], [pxB, yB], [pxB, pyB]], '#a5b4fc', 2);
        H.text(g, S.closed ? 'المفتاح مغلق' : 'المفتاح مفتوح', xl + (pxT - xl) * 0.46, yT - fs(k, 26), { s: fs(k, 12), c: '#e2e8f0' }); }
      H.text(g, S.ac ? `AC ${S.V} V` : `${S.V} V`, xl - fs(k, 30), cy + fs(k, 22), { s: fs(k, 12), c: '#fde68a', dir: 'ltr' });
      // secondary circuit (right): galvanometer
      const [sxT, syT] = pt(aS0 - 0.05, R + rw * 1.25), [sxB, syB] = pt(aS1 + 0.05, R + rw * 1.25);
      const gr = clamp(38 * k, 26, 44), xr = Math.min(w - gr - 12, cx + R + rw + 140 * k);
      line(g, [[sxT, syT], [sxT, yT], [xr, yT], [xr, cy - gr]], '#a5b4fc', 2); line(g, [[xr, cy + gr * 0.5], [xr, yB], [sxB, yB], [sxB, syB]], '#a5b4fc', 2);
      galv(g, xr, cy, gr, S.i2 / 0.06, 'كلفانوميتر', fmt(S.i2, 'A'), k);
      M.i1.textContent = fmt(S.i1, 'A'); M.d.textContent = fmt(S.di, 'A/s'); M.e2.textContent = fmt(e2, 'V'); M.i2.textContent = fmt(S.i2, 'A'); M.M.textContent = Mm().toFixed(2) + ' H  (L1 = ' + L1().toFixed(1) + ' H)';
      drawRoll(G1, r1, S.t, [{ i: 1, c: '#f59e0b', lab: 'I1 الابتدائي (A)' }], { yl: 'I1 (A)', min: 0.5 });
      drawRoll(G2, r2, S.t, [{ i: 1, c: '#34d399', lab: 'I2 الثانوي (mA)' }], { yl: 'I2 (mA)', min: 2 });
      const changing = Math.abs(S.di) > 0.02;
      if (S.ac) cap('المصدر <b>متناوب</b>: تيار الابتدائي يتغير باستمرار مقداراً واتجاهاً ← الفيض الذي يخترق الثانوي يتغير باستمرار ← <b>تيار محتث متناوب</b> في الثانوي ومؤشر الكلفانوميتر يتذبذب على جانبي الصفر (مبدأ عمل المحولة).');
      else if (S.closed && changing) cap('لحظة <b>إغلاق</b> المفتاح: تيار الابتدائي <b>ينمو</b> ← الفيض الذي يخترق الثانوي يتزايد ← تتولد <bdi dir="ltr">ε<sub>2</sub> = −M ΔI<sub>1</sub>/Δt</bdi> وينحرف المؤشر إلى جهة؛ والتيار المحتث يعاكس تزايد الفيض (لنز).');
      else if (S.closed) cap('المفتاح <b>مغلق</b> والتيار في الابتدائي <b>ثابت</b> ← الفيض ثابت ← <b>لا تيار محتث</b>، ويعود مؤشر الكلفانوميتر إلى الصفر.');
      else if (changing) cap('لحظة <b>فتح</b> المفتاح: تيار الابتدائي <b>يتلاشى بسرعة</b> ← الفيض يتناقص ← ينحرف المؤشر إلى <b>الجهة المعاكسة</b> وبمقدار أكبر لسرعة التلاشي.');
      else cap('المفتاح <b>مفتوح</b> ولا تيار في الابتدائي ← لا فيض ← لا تيار محتث. أغلق المفتاح وراقب الكلفانوميتر.');
    }
    return { step, draw };
  }

  // =====================================================================================  Lenz's law: every case in chapter 2 (figs 25, 26, 51, 57-60, 65 + the falling-magnet question)
  function lenz(api, ui, pre) {
    const cap = capper(api);
    const CASES = [['nIn', 'تقريب القطب الشمالي N من الحلقة – الشكل (25)'], ['nOut', 'إبعاد القطب الشمالي N عن الحلقة – الشكل (26)'], ['sIn', 'تقريب القطب الجنوبي S من الحلقة'], ['sOut', 'إبعاد القطب الجنوبي S عن الحلقة'],
      ['fall', 'ساق تسقط سقوطاً حراً خلال حلقة مقفلة – الشكل (59)'], ['open', 'ساق تسقط خلال حلقة غير مقفلة (مفتوحة) – الشكل (60)'], ['coil', 'ملف وبطارية ومفتاح تواجهه حلقة – س8 الشكل (65)'], ['plane', 'حلقة في مجال عمودي على الصفحة يتغير – الشكلان (51) و(58)']];
    let cs = P(pre, 'case', 'nIn'); if (!CASES.some(c => c[0] === cs)) cs = 'nIn';
    const g0 = 9.8, Lr = 1.6, NQ = 24;
    const S = { cs, pole: 'N', zb: 2.6, v: 0, mo: 'still', closed: true, Ic: 0, sw: false, Bp: 0.5, Bdir: P(pre, 'bdir', 'out') === 'in' ? -1 : 1, Bmo: 'still', phi: 0, dphi: 0, I: 0, F: 0, a: g0, t: 0, run: false };
    const phiAt = zb => { let s = 0; for (let i = 0; i < NQ; i++) { const hh = zb + (i + 0.5) / NQ * Lr; s += 0.5 / Math.pow(hh * hh + 1, 1.5); } return s / NQ * 3; }; // flux (downward) of a vertical rod magnet, N at bottom
    const dphiAt = zb => (phiAt(zb + 1e-3) - phiAt(zb - 1e-3)) / 2e-3;
    let dmax = 0; for (let z = -3; z < 3; z += 0.02) dmax = Math.max(dmax, Math.abs(dphiAt(z)));
    const cDamp = 0.55 * g0 / (dmax * dmax * Math.sqrt(2 * g0 * 2.2));
    const roll = Roll(6);
    let ready = false;
    const sel = ui.select('الحالة', CASES, S.cs, k => { if (ready) setCase(k); });
    const rm = ui.row(), bm = {};
    bm.in = ui.button(rm, '⬇ قرّب', '', () => setMo('in')); bm.out = ui.button(rm, '⬆ أبعد', '', () => setMo('out'));
    const bStill = ui.button(null, '⏸ أوقف (فيض ثابت)', 'wide', () => setMo('still'));
    const bDrop = ui.button(null, '▶ أسقط الساق', 'gold wide', () => drop());
    const bSw = ui.button(null, '', 'gold wide', () => { S.sw = !S.sw; syncBtns(); });
    const rB = ui.row(), bB = {};
    bB.up = ui.button(rB, '⬆ زِد B', '', () => { S.Bmo = 'up'; syncBtns(); }); bB.dn = ui.button(rB, '⬇ أنقص B', '', () => { S.Bmo = 'down'; syncBtns(); });
    const bBst = ui.button(null, '⏸ ثبّت B', 'wide', () => { S.Bmo = 'still'; syncBtns(); });
    const bBd = ui.button(null, '', 'wide', () => { S.Bdir *= -1; S.phi = flux(); syncBtns(); });
    const M = ui.meters([['phi', 'الفيض Φ (نسبي)'], ['d', 'ΔΦ/Δt'], ['I', 'التيار المحتث (نسبي)'], ['a', 'تعجيل الساق a (m/s²)']]);
    const G = ui.graph();
    ui.note('<b>قانون لنز:</b> التيار المحتث يكون باتجاه يولّد مجالاً مغناطيسياً محتثاً <b>يعاكس التغير في الفيض</b> الذي ولّده: الفيض يتزايد ← B<sub>ind</sub> معاكس لـ B ← تنافر. الفيض يتناقص ← B<sub>ind</sub> باتجاه B ← تجاذب. الحلقة غير المقفلة: تتولد ε<sub>ind</sub> فقط ولا ينساب تيار فلا قوة.');
    function vert() { return ['nIn', 'nOut', 'sIn', 'sOut', 'fall', 'open'].indexOf(S.cs) >= 0; }
    function setMo(m) { S.mo = m; syncBtns(); }
    function drop() { S.zb = 2.4; S.v = 0; S.run = true; roll.clear(); S.phi = flux(); }
    function syncBtns() {
      const c = S.cs, mag = ['nIn', 'nOut', 'sIn', 'sOut'].indexOf(c) >= 0, fall = c === 'fall' || c === 'open', pl = c === 'plane';
      rm.style.display = mag ? '' : 'none'; bStill.style.display = mag ? '' : 'none'; bDrop.style.display = fall ? '' : 'none'; bSw.style.display = c === 'coil' ? '' : 'none';
      rB.style.display = pl ? '' : 'none'; bBst.style.display = pl ? '' : 'none'; bBd.style.display = pl ? '' : 'none'; M.a.parentNode.style.display = fall ? '' : 'none';
      bm.in.classList.toggle('on', S.mo === 'in'); bm.out.classList.toggle('on', S.mo === 'out'); bStill.classList.toggle('on', S.mo === 'still');
      bSw.textContent = S.sw ? '⏏ افتح المفتاح' : '⏎ أغلق المفتاح'; bSw.classList.toggle('on', S.sw);
      bB.up.classList.toggle('on', S.Bmo === 'up'); bB.dn.classList.toggle('on', S.Bmo === 'down'); bBst.classList.toggle('on', S.Bmo === 'still');
      bBd.textContent = S.Bdir > 0 ? 'المجال خارج من الصفحة • (اجعله داخلاً ×)' : 'المجال داخل في الصفحة × (اجعله خارجاً •)';
    }
    function setCase(c) {
      S.cs = c; S.closed = c !== 'open'; S.pole = c[0] === 's' ? 'S' : 'N'; S.run = false; S.v = 0; S.I = 0; S.F = 0; roll.clear();
      if (c === 'nIn' || c === 'sIn') { S.zb = 2.6; S.mo = 'in'; } else if (c === 'nOut' || c === 'sOut') { S.zb = 0.75; S.mo = 'out'; } else S.mo = 'still';
      if (c === 'fall' || c === 'open') { S.zb = 2.4; S.run = true; }
      if (c === 'coil') { S.sw = false; S.Ic = 0; }
      if (c === 'plane') { S.Bp = 0.5; S.Bmo = 'up'; }
      S.phi = flux(); S.dphi = 0; syncBtns();
    }
    function flux() {
      if (vert()) return (S.pole === 'N' ? 1 : -1) * phiAt(S.zb);
      if (S.cs === 'coil') return 0.8 * S.Ic;
      return S.Bdir * S.Bp; // plane: + = out of the page
    }
    const LY = { sH: 600, tY: 52 };
    ready = true; setCase(S.cs);
    function step(dt) {
      S.t += dt; const sdt = dt * 0.45; // slow motion
      const c = S.cs;
      if (c === 'nIn' || c === 'sIn' || c === 'nOut' || c === 'sOut') {
        const sp = 1.2; S.v = S.mo === 'in' ? -sp : S.mo === 'out' ? sp : 0;
        S.zb = clamp(S.zb + S.v * sdt, 0.7, 2.7); if ((S.zb <= 0.7 && S.mo === 'in') || (S.zb >= 2.7 && S.mo === 'out')) { S.mo = 'still'; S.v = 0; syncBtns(); }
      } else if (c === 'fall' || c === 'open') {
        if (S.run) { const d = dphiAt(S.zb), I = S.closed ? -(S.pole === 'N' ? 1 : -1) * d * S.v : 0; S.F = S.closed ? -cDamp * d * d * S.v : 0; S.a = -g0 + S.F; S.v += S.a * sdt; S.zb += S.v * sdt; void I;
          if (S.zb < -Lr - 2.6) { S.run = false; S.auto = 1.2; } }
        else if (S.auto > 0) { S.auto -= dt; if (S.auto <= 0) drop(); }
      } else if (c === 'coil') { const tau = S.sw ? 0.3 : 0.1; S.Ic += ((S.sw ? 1 : 0) - S.Ic) * Math.min(1, sdt / tau); }
      else { const r = 0.35; if (S.Bmo === 'up') { S.Bp += r * sdt; if (S.Bp >= 1) { S.Bp = 1; S.Bmo = 'still'; syncBtns(); } } else if (S.Bmo === 'down') { S.Bp -= r * sdt; if (S.Bp <= 0) { S.Bp = 0; S.Bmo = 'still'; syncBtns(); } } }
      const ph = flux(); S.dphi = (ph - S.phi) / Math.max(sdt, 1e-5); S.phi = ph;
      const Iref = c === 'coil' ? 1.6 : c === 'plane' ? 0.35 : (c === 'fall' || c === 'open') ? 6 : 1.6;
      S.I = S.closed ? S.dphi / Iref : 0; if (Math.abs(S.I) < 0.01) S.I = 0;
      if (!(c === 'fall' || c === 'open')) S.a = 0;
      roll.push(S.t, [S.I, (c === 'fall' || c === 'open') ? -S.a / g0 : 0]);
    }
    // helpers
    function vArrow(g, x, y0, y1, col, lw, lab, k) { H.arrow(g, x, y0, x, y1, col, lw, 10); if (lab) H.text(g, lab, x + 16 * k + 8, (y0 + y1) / 2, { s: fs(k, 13), c: col, dir: 'ltr' }); }
    function ringCurrentArrows(g, cx, cy, a, b, ccwTop, lvl, col) { // ccw as seen from above = decreasing t on the screen ellipse
      g.save(); g.globalAlpha = clamp(0.35 + lvl, 0, 1);
      for (const t of [Math.PI * 0.28, Math.PI * 0.5, Math.PI * 0.72]) { const x = cx + a * Math.cos(t), y = cy + b * Math.sin(t), d = ccwTop ? -1 : 1, tx = -a * Math.sin(t) * d, ty = b * Math.cos(t) * d, n = Math.hypot(tx, ty); H.arrow(g, x - tx / n * 10, y - ty / n * 10, x + tx / n * 10, y + ty / n * 10, col, 3, 10); }
      g.restore();
    }
    function table(g, x0, y0, wT, rows, k) {
      const rh = fs(k, 24), hT = rows.length * rh + 14; g.fillStyle = 'rgba(8,12,32,.88)'; H.rr(g, x0, y0, wT, hT, 10); g.fill(); g.strokeStyle = '#334155'; g.lineWidth = 1; g.stroke();
      rows.forEach(([l, v, c], i) => { const y = y0 + 7 + rh * (i + 0.5); H.text(g, l, x0 + wT - 10, y, { s: fs(k, 12.5), c: '#94a3b8', a: 'right' }); H.text(g, v, x0 + 10, y, { s: fs(k, 13.5), c: c || '#e2e8f0', a: 'left' }); });
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu), c = S.cs, lvl = clamp(Math.abs(S.I), 0, 1), on = lvl > 0.04;
      const port = hu > w * 0.95, hTab = 7 * fs(k, 24) + 14;
      const wT = port ? Math.min(w - 24, 470) : clamp(300 * k, 230, 330), xT = port ? (w - wT) / 2 : w - wT - 12, scW = port ? w : xT - 10;
      LY.sH = port ? hu - hTab - 16 : hu; LY.tY = port ? hu - hTab - 8 : Math.max(80, hu * 0.1);
      const inc = S.dphi > 0, decSign = Math.sign(S.phi) * Math.sign(S.dphi); // >0: |flux| grows
      const fluxTxt = !S.closed && Math.abs(S.dphi) > 0.02 ? (decSign > 0 ? 'يتزايد' : 'يتناقص') : Math.abs(S.dphi) < 0.02 ? 'ثابت' : decSign > 0 ? 'يتزايد' : 'يتناقص';
      if (c === 'plane') return drawPlane(g, w, hu, k, scW, xT, wT, lvl, on, fluxTxt);
      const cx = scW * 0.5, ry0 = LY.sH * 0.6, a = clamp(Math.min(105 * k, scW * 0.26), 55, 125), b = a * 0.3, u = Math.min(a, (ry0 - 22) / 4.45);
      // B direction at the ring (down = +phi)
      const Bdown = S.phi >= 0, BindUp = on ? S.I > 0 : null; // I>0 <=> induced field up (opposes increase of downward flux)
      // ring back half
      const ringCol = '#d97706';
      g.lineWidth = 6; g.strokeStyle = '#92400e'; g.beginPath(); g.ellipse(cx, ry0, a, b, 0, Math.PI, Math.PI * 2); g.stroke();
      let yTopObj, yBotObj;
      if (c === 'coil') {
        const ny = 9, cy0 = ry0 - 2.3 * u, ca = a * 0.62, cb = ca * 0.3; yTopObj = cy0 - 0.5 * u; yBotObj = cy0 + 0.5 * u;
        g.fillStyle = 'rgba(148,163,184,.18)'; g.fillRect(cx - ca, yTopObj, 2 * ca, u);
        for (let i = 0; i < ny; i++) { const y = yTopObj + (i + 0.5) * u / ny; g.strokeStyle = '#92400e'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(cx, y, ca, cb, 0, Math.PI, Math.PI * 2); g.stroke(); g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, y, ca, cb, 0, 0, Math.PI); g.stroke(); }
        if (S.Ic > 0.03) { ringCurrentArrows(g, cx, yBotObj - u * 0.1, ca, cb, false, S.Ic, '#fbbf24'); H.text(g, 'تيار الملف', cx - ca - fs(k, 40), yBotObj - u * 0.1, { s: fs(k, 12), c: '#fbbf24' });
          H.text(g, 'N', cx + ca + 14, yBotObj, { s: fs(k, 16), c: '#f87171', dir: 'ltr' }); H.text(g, 'S', cx + ca + 14, yTopObj, { s: fs(k, 16), c: '#60a5fa', dir: 'ltr' }); }
        // battery + switch
        const bx = cx - ca - 70 * k; line(g, [[cx - ca, yTopObj + 4], [bx, yTopObj + 4], [bx, (yTopObj + yBotObj) / 2 - 16]], '#a5b4fc', 2); battery(g, bx, (yTopObj + yBotObj) / 2, k, '', true);
        line(g, [[bx, (yTopObj + yBotObj) / 2 + 8], [bx, yBotObj + 24 * k], [bx + 26 * k, yBotObj + 24 * k]], '#a5b4fc', 2); swDraw(g, bx + 26 * k, yBotObj + 24 * k, bx + 60 * k, S.sw); line(g, [[bx + 60 * k, yBotObj + 24 * k], [cx - ca, yBotObj + 24 * k], [cx - ca, yBotObj - 4]], '#a5b4fc', 2);
        H.text(g, 'الملف', cx, yTopObj - fs(k, 14), { s: fs(k, 13), c: '#fbbf24' });
      } else {
        // vertical bar magnet
        const yb = ry0 - S.zb * u, yt = yb - Lr * u, mw = 0.34 * u; yTopObj = yt; yBotObj = yb;
        const botN = S.pole === 'N';
        if (botN) glowField(g, cx, yt, cx, yb, mw / 2, 0.75, S.t, { n: 4, sp: 2.6 }); else glowField(g, cx, yb, cx, yt, mw / 2, 0.75, S.t, { n: 4, sp: 2.6 });
        g.fillStyle = botN ? '#dc2626' : '#2563eb'; g.fillRect(cx - mw / 2, yb - Lr * u / 2, mw, Lr * u / 2); g.fillStyle = botN ? '#2563eb' : '#dc2626'; g.fillRect(cx - mw / 2, yt, mw, Lr * u / 2);
        g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.strokeRect(cx - mw / 2, yt, mw, Lr * u);
        H.text(g, botN ? 'N' : 'S', cx, yb - 0.25 * u, { s: fs(k, 17), c: '#fff', dir: 'ltr' }); H.text(g, botN ? 'S' : 'N', cx, yt + 0.25 * u, { s: fs(k, 17), c: '#fff', dir: 'ltr' });
        if (Math.abs(S.v) > 0.05) H.arrow(g, cx + mw / 2 + 14, (yt + yb) / 2 - 14 * Math.sign(-S.v), cx + mw / 2 + 14, (yt + yb) / 2 + 14 * Math.sign(-S.v), '#e2e8f0', 2, 8), H.text(g, 'v', cx + mw / 2 + 26, (yt + yb) / 2, { s: fs(k, 13), c: '#e2e8f0', dir: 'ltr' });
      }
      // external field lines through the ring
      const fa = clamp(Math.abs(S.phi) * 1.4, 0.15, 0.9);
      g.save(); g.globalAlpha = fa;
      for (const dx of [-0.75, -0.4, 0.4, 0.75]) { const x1 = cx + dx * a, yA = ry0 - 0.9 * u, yB = ry0 + 0.9 * u; H.arrow(g, x1, Bdown ? yA : yB, x1, Bdown ? yB : yA, '#a78bfa', 1.6, 8); }
      g.restore(); H.text(g, 'B المؤثر', cx - a - fs(k, 30), ry0 + 0.55 * u, { s: fs(k, 12.5), c: '#c4b5fd' });
      // induced field (inside the ring, off the axis)
      if (on && S.closed) { const x = cx + 0.18 * a + 0.34 * u * 0.5; vArrow(g, x, BindUp ? ry0 + 0.75 * u : ry0 - 0.75 * u, BindUp ? ry0 - 0.75 * u : ry0 + 0.75 * u, '#4ade80', 4, 'B', k); H.text(g, 'ind', x + 16 * k + 22, (ry0) + 8, { s: 10, c: '#4ade80', dir: 'ltr' }); }
      // ring front half (+ gap if open) and current
      g.lineWidth = 6; g.strokeStyle = ringCol; g.beginPath(); if (S.closed) g.ellipse(cx, ry0, a, b, 0, 0, Math.PI); else { g.ellipse(cx, ry0, a, b, 0, 0, Math.PI * 0.45); g.moveTo(cx + a * Math.cos(Math.PI * 0.55), ry0 + b * Math.sin(Math.PI * 0.55)); g.ellipse(cx, ry0, a, b, 0, Math.PI * 0.55, Math.PI); } g.stroke();
      if (!S.closed) H.text(g, 'فجوة', cx, ry0 + b + fs(k, 14), { s: fs(k, 12), c: '#fca5a5' });
      H.text(g, S.closed ? 'حلقة مقفلة' : 'حلقة غير مقفلة', cx - a - fs(k, 34), ry0 - 4, { s: fs(k, 12.5), c: '#fbbf24' });
      if (on && S.closed) { ringCurrentArrows(g, cx, ry0, a, b, BindUp, lvl, '#f472b6'); H.text(g, 'I', cx + a * 0.25, ry0 + b + fs(k, 16), { s: fs(k, 15), c: '#f472b6', dir: 'ltr' }); }
      // face of the ring seen from above (book style)
      const ix = cx + a + 40 * k + 10, iy = ry0 - 1.5 * u, ir = clamp(26 * k, 18, 30);
      g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.fillStyle = '#fff7e6'; g.fill(); g.strokeStyle = '#d97706'; g.lineWidth = 3; g.stroke();
      const facePole = on && S.closed ? (BindUp ? 'N' : 'S') : '–';
      H.text(g, facePole, ix, iy, { s: fs(k, 20), c: facePole === 'N' ? '#b91c1c' : facePole === 'S' ? '#1d4ed8' : '#64748b', dir: 'ltr' });
      if (on && S.closed) circArrow(g, ix, iy, ir + 9, BindUp, '#f472b6', 1);
      H.text(g, 'الوجه العلوي من الأعلى', ix, iy + ir + fs(k, 22), { s: fs(k, 11), c: '#94a3b8' });
      // force on the magnet / ring
      let ftype = 'لا توجد قوة', fcol = '#94a3b8';
      if (on && S.closed) { const rep = decSign > 0; ftype = rep ? 'تنافر' : 'تجاذب'; fcol = rep ? '#f87171' : '#38bdf8';
        const above = c === 'coil' || S.zb > -Lr / 2, upOnObj = rep === above, fx = c === 'coil' ? cx + a * 0.62 + 48 : cx - 0.17 * u - 26, fy = (yTopObj + yBotObj) / 2, L = 26 + 40 * lvl;
        H.arrow(g, fx, fy, fx, fy + (upOnObj ? -L : L), fcol, 4, 11); H.text(g, 'F', fx - 14, fy + (upOnObj ? -L : L) / 2, { s: fs(k, 15), c: fcol, dir: 'ltr' }); }
      // info table (the book's Lenz summary)
      const curTxt = !S.closed ? 'لا ينساب (ε فقط)' : !on ? 'لا يوجد' : (BindUp ? 'عكس عقارب الساعة' : 'مع عقارب الساعة') + ' (من الأعلى)';
      const rows = [['الفيض في الحلقة', fluxTxt, fluxTxt === 'ثابت' ? '#94a3b8' : '#fde68a'], ['B المؤثر', Bdown ? '↓ نحو الأسفل' : '↑ نحو الأعلى', '#c4b5fd'],
        ['B المحتث', !S.closed || !on ? '—' : (BindUp ? '↑' : '↓') + (BindUp === Bdown ? ' معاكس لـ B' : ' باتجاه B'), '#4ade80'], ['التيار المحتث', curTxt, '#f472b6'],
        ['قطب الوجه العلوي', facePole === '–' ? '—' : facePole, '#fca5a5'], ['نوع القوة', ftype, fcol]];
      if (c === 'coil' && on) rows[3] = ['التيار المحتث', decSign > 0 ? 'معاكس لتيار الملف' : 'باتجاه تيار الملف', '#f472b6'];
      if (c === 'fall' || c === 'open') rows.push(['تعجيل الساق', Math.abs(S.a + g0) < 0.05 ? 'a = g' : 'a < g', '#fde68a']);
      table(g, xT, LY.tY, wT, rows, k);
      meters(); explain(fluxTxt, ftype, BindUp, Bdown);
    }
    function drawPlane(g, w, hu, k, scW, xT, wT, lvl, on, fluxTxt) {
      const cx = scW * 0.5, cy = LY.sH * 0.45, R = clamp(Math.min(scW * 0.26, LY.sH * 0.26), 50, 130), x0 = cx - R * 1.7, x1 = cx + R * 1.7, y0 = cy - R * 1.5, y1 = cy + R * 1.5;
      g.fillStyle = 'rgba(124,58,237,.07)'; g.fillRect(x0, y0, x1 - x0, y1 - y0);
      const out = S.Bdir > 0, step = 30; g.save(); g.globalAlpha = clamp(0.15 + S.Bp * 0.8, 0.12, 0.95); g.strokeStyle = g.fillStyle = '#a78bfa'; g.lineWidth = 1.8;
      for (let x = x0 + step / 2; x < x1; x += step) for (let y = y0 + step / 2; y < y1; y += step) { if (Math.hypot(x - cx, y - cy) < R * 0.62) continue;
        if (!out) { g.beginPath(); g.moveTo(x - 5, y - 5); g.lineTo(x + 5, y + 5); g.moveTo(x + 5, y - 5); g.lineTo(x - 5, y + 5); g.stroke(); } else { g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); } }
      g.restore();
      H.text(g, `B المؤثر ${out ? '• خارج من الصفحة' : '× داخل في الصفحة'} = ${S.Bp.toFixed(2)} T`, cx, y0 - 12, { s: fs(k, 13), c: '#c4b5fd' });
      // ring with a gap at the bottom joined to R
      g.strokeStyle = '#d97706'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R, Math.PI / 2 + 0.12, Math.PI / 2 - 0.12 + Math.PI * 2); g.stroke();
      const gx0 = cx + R * Math.cos(Math.PI / 2 + 0.12), gx1 = cx + R * Math.cos(Math.PI / 2 - 0.12), gy = cy + R * Math.sin(Math.PI / 2 - 0.12), ry = y1 + 26 * k;
      line(g, [[gx0, gy], [gx0, ry], [cx - 30, ry]], '#d97706', 3); line(g, [[gx1, gy], [gx1, ry], [cx + 30, ry]], '#d97706', 3);
      g.strokeStyle = '#e2e8f0'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 30, ry); for (let i = 0; i < 6; i++) g.lineTo(cx - 25 + i * 10, ry + (i % 2 ? 8 : -8)); g.lineTo(cx + 30, ry); g.stroke(); H.text(g, 'R', cx, ry + fs(k, 20), { s: fs(k, 14), c: '#e2e8f0', dir: 'ltr' });
      // induced current: cw on screen when an out-of-page flux grows (book fig 58)
      const cwS = on ? (S.I > 0) === out : null; // I>0 opposes growth of signed flux
      let bindOut = null;
      if (on) { bindOut = !cwS; g.save(); g.globalAlpha = clamp(0.4 + lvl, 0, 1);
        for (const t of [-Math.PI * 0.8, -Math.PI * 0.3, Math.PI * 0.05, Math.PI * 0.95]) { const x = cx + R * Math.cos(t), y = cy + R * Math.sin(t), d = cwS ? 1 : -1, tx = -Math.sin(t) * d, ty = Math.cos(t) * d; H.arrow(g, x - tx * 10, y - ty * 10, x + tx * 10, y + ty * 10, '#f472b6', 3, 10); }
        const dR = cwS ? -1 : 1; H.arrow(g, cx - 22 * dR, ry - 18, cx + 22 * dR, ry - 18, '#f472b6', 2.5, 9); g.restore();
        // induced field symbol at the centre
        g.save(); g.strokeStyle = g.fillStyle = '#4ade80'; g.lineWidth = 3; const rr = R * 0.32; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.stroke();
        if (bindOut) { g.beginPath(); g.arc(cx, cy, rr * 0.25, 0, 7); g.fill(); } else { const q = rr * 0.6; g.beginPath(); g.moveTo(cx - q, cy - q); g.lineTo(cx + q, cy + q); g.moveTo(cx + q, cy - q); g.lineTo(cx - q, cy + q); g.stroke(); }
        g.restore(); H.text(g, 'B ind', cx, cy + R * 0.32 + fs(k, 14), { s: fs(k, 12), c: '#4ade80', dir: 'ltr' }); }
      const rows = [['الفيض في الحلقة', fluxTxt, fluxTxt === 'ثابت' ? '#94a3b8' : '#fde68a'], ['B المؤثر', out ? '• خارج من الصفحة' : '× داخل في الصفحة', '#c4b5fd'],
        ['B المحتث', !on ? '—' : (bindOut ? '• خارج' : '× داخل') + (bindOut === out ? ' (باتجاه B)' : ' (معاكس لـ B)'), '#4ade80'], ['التيار في الحلقة', !on ? 'لا يوجد' : cwS ? 'مع عقارب الساعة' : 'عكس عقارب الساعة', '#f472b6'],
        ['التيار في R', !on ? '—' : cwS ? 'من اليمين إلى اليسار' : 'من اليسار إلى اليمين', '#f472b6']];
      table(g, xT, LY.tY, wT, rows, k);
      meters();
      cap(!on ? `الفيض <b>ثابت</b> ← لا يتولد تيار محتث. اضغط «زِد B» أو «أنقص B».` : `الفيض ${fluxTxt === 'يتزايد' ? '<b>يتزايد</b> ← يتولد تيار محتث يولد مجالاً محتثاً <b>معاكساً</b> للمجال المؤثر' : '<b>يتناقص</b> ← يتولد تيار محتث يولد مجالاً محتثاً <b>باتجاه</b> المجال المؤثر'} (قانون لنز)، فيدور التيار في الحلقة <b>${cwS ? 'مع' : 'عكس'} عقارب الساعة</b> وينساب في R <b>${cwS ? 'من اليمين إلى اليسار' : 'من اليسار إلى اليمين'}</b>.`);
    }
    function meters() {
      M.phi.textContent = S.phi.toFixed(3); M.d.textContent = S.dphi.toFixed(2); M.I.textContent = S.closed ? S.I.toFixed(2) : '0 (حلقة مفتوحة)'; M.a.textContent = (S.cs === 'fall' || S.cs === 'open') ? (-S.a).toFixed(2) + '  (g = 9.8)' : '—';
      drawRoll(G, roll, S.t, (S.cs === 'fall' || S.cs === 'open') ? [{ i: 1, c: '#f472b6', lab: 'I المحتث' }, { i: 2, c: '#fde68a', lab: 'a / g' }] : [{ i: 1, c: '#f472b6', lab: 'I المحتث' }], { yl: '', min: 1 });
    }
    function explain(fluxTxt, ftype, BindUp, Bdown) {
      const c = S.cs;
      if (c === 'open') return cap('الحلقة <b>غير مقفلة</b>: تتولد فيها <b>قوة دافعة كهربائية محتثة فقط</b> ولا ينساب تيار محتث، فلا يتولد مجال مغناطيسي محتث ولا تتأثر الساق بأية قوة؛ لذا تسقط <b>بتعجيل الجاذبية g</b> (لاحظ a في الجدول والمخطط).');
      if (c === 'fall') return cap(S.zb > -Lr / 2 ? '<b>اقتراب</b> القطب الشمالي يزيد الفيض ← تيار محتث عكس عقارب الساعة (من الأعلى) يولد في الوجه العلوي <b>قطباً شمالياً يتنافر</b> مع القطب المقترب ← قوة معرقلة نحو الأعلى ← تسقط الساق <b>بتعجيل أصغر من g</b>.'
        : 'بعد مرور الساق <b>يتناقص</b> الفيض ← ينعكس التيار المحتث ← تتولد قوة <b>تجاذب</b> تسحب الساق نحو الأعلى (تعرقل ابتعادها) ← يبقى <b>a &lt; g</b>.');
      if (c === 'coil') return cap(!S.sw && S.Ic < 0.03 ? '(a) المفتاح <b>مفتوح</b>: لا فيض يخترق الحلقة ← لا تيار محتث. أغلق المفتاح.' : fluxTxt === 'يتزايد' ? '(b) لحظة <b>إغلاق</b> المفتاح: الفيض يتزايد ← تيار محتث في الحلقة <b>معاكس لتيار لفات الملف</b> ← قطب مماثل لقطب الملف المواجه ← <b>تنافر</b>.' : fluxTxt === 'يتناقص' ? '(c) لحظة <b>فتح</b> المفتاح: الفيض يتناقص ← تيار محتث <b>باتجاه تيار لفات الملف</b> ← قطب مخالف ← <b>تجاذب</b>.' : 'المفتاح مغلق والتيار ثابت ← الفيض ثابت ← لا تيار محتث. افتح المفتاح الآن.');
      const P_ = S.pole === 'N' ? 'الشمالي' : 'الجنوبي';
      if (fluxTxt === 'ثابت') return cap(`الساق ساكنة نسبة للحلقة ← الفيض <b>ثابت</b> ← لا تيار محتث ولا قوة. اضغط «قرّب» أو «أبعد».`);
      cap(fluxTxt === 'يتزايد' ? `تقريب القطب ${P_} يزيد الفيض الذي يخترق الحلقة ← تيار محتث <b>${BindUp ? 'عكس' : 'مع'} عقارب الساعة</b> (من الأعلى) يولد مجالاً محتثاً <b>معاكساً</b> للمجال المؤثر ← يتولد في الوجه المقابل قطب <b>${S.pole === 'N' ? 'شمالي' : 'جنوبي'}</b> يتنافر مع القطب المقترب (لنز).`
        : `إبعاد القطب ${P_} يقلل الفيض ← تيار محتث <b>${BindUp ? 'عكس' : 'مع'} عقارب الساعة</b> (من الأعلى) يولد مجالاً محتثاً <b>باتجاه</b> المجال المؤثر ← يتولد في الوجه المقابل قطب <b>${S.pole === 'N' ? 'جنوبي' : 'شمالي'}</b> يتجاذب مع القطب المبتعد (لنز).`);
    }
    return { step, draw };
  }

  // =====================================================================================  activity (1): electromagnetic induction, three parts (book p.39, figs 11-a..d)
  function act1(api, ui, pre) {
    const cap = capper(api);
    const S = { cs: clamp(+P(pre, 'case', 1), 1, 3) | 0, x: 0, mo: 'still', sp: 0.45, I1: 0, closed: false, phi: 0, dphi: 0, t: 0, fr: 0 };
    const I0 = 1, gx = x => Math.pow(1 + Math.pow(6 * (1 - x), 2), -1.5);
    const roll = Roll(6);
    const rc = ui.row(), bc = {};
    bc[1] = ui.button(rc, 'أولاً: ساق مغناطيسية', '', () => setCase(1));
    bc[2] = ui.button(rc, 'ثانياً: ملف ابتدائي متحرك', '', () => setCase(2));
    bc[3] = ui.button(null, 'ثالثاً: الابتدائي داخل الثانوي + مفتاح', 'wide', () => setCase(3));
    const rm = ui.row(), bm = {};
    bm.in = ui.button(rm, '➡ قرّب', '', () => setMo('in'));
    bm.out = ui.button(rm, '⬅ أبعد', '', () => setMo('out'));
    bm.still = ui.button(null, '⏸ أوقف (لا حركة نسبية)', 'wide', () => setMo('still'));
    const bSw = ui.button(null, '', 'gold wide', () => { S.closed = !S.closed; syncSw(); });
    const sSp = ui.slider('سرعة الحركة', 0.1, 1, 0.05, S.sp, v => (v * 40).toFixed(0) + ' cm/s', v => { S.sp = v; });
    const M = ui.meters([['phi', 'الفيض الذي يخترق الثانوي (نسبي)'], ['d', 'ΔΦ/Δt'], ['i', 'التيار المحتث (μA)']]);
    const G = ui.graph();
    ui.note('<b>نستنتج:</b> تستحث ε<sub>ind</sub> وينساب تيار محتث في دائرة مقفلة <b>فقط عند تغير الفيض</b> المغناطيسي الذي يخترقها لوحدة الزمن، وتكون القطبية باتجاه معين عند <b>تزايد</b> الفيض وباتجاه معاكس عند <b>تناقصه</b>.');
    function setMo(m) { S.mo = m; for (const k in bm) bm[k].classList.toggle('on', k === m); }
    function syncSw() { bSw.textContent = S.closed ? '⏏ افتح المفتاح' : '⏎ أغلق المفتاح'; bSw.classList.toggle('on', S.closed); }
    function setCase(c) {
      S.cs = c; for (const k in bc) bc[k].classList.toggle('on', +k === c);
      const mv = c !== 3; [bm.in, bm.out, bm.still].forEach(b => b.style.display = mv ? '' : 'none'); rm.style.display = mv ? '' : 'none'; sSp.el.style.display = mv ? '' : 'none';
      bSw.style.display = mv ? 'none' : ''; S.closed = false; S.I1 = c === 2 ? I0 : 0; S.x = 0; setMo(mv ? 'still' : 'still'); syncSw(); roll.clear(); S.phi = flux(); S.dphi = 0;
    }
    function flux() { return S.cs === 3 ? 2.2 * S.I1 / I0 : (S.cs === 2 ? S.I1 / I0 : 1) * gx(S.x); }
    setCase(S.cs); if (S.cs !== 3 && P(pre, 'motion', '') === 'in') setMo('in');
    function step(dt) {
      S.t += dt;
      if (S.cs !== 3) {
        if (S.mo === 'in') { S.x = Math.min(1, S.x + S.sp * dt); if (S.x >= 1) setMo('still'); }
        else if (S.mo === 'out') { S.x = Math.max(0, S.x - S.sp * dt); if (S.x <= 0) setMo('still'); }
        S.I1 = S.cs === 2 ? I0 : 0;
      } else { const tau = S.closed ? 0.18 : 0.07; S.I1 += ((S.closed ? I0 : 0) - S.I1) * Math.min(1, dt / tau); }
      const ph = flux(); S.dphi = (ph - S.phi) / Math.max(dt, 1e-4); S.phi = ph;
      const scale = S.cs === 3 ? 13 : 3.2, target = clamp(-S.dphi / scale, -1.05, 1.05);
      S.fr += (target - S.fr) * Math.min(1, dt * 14);
      roll.push(S.t, [S.fr * 60]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu), cy = Math.max(110, hu * 0.36);
      const ry = clamp(82 * k, 44, 92), Ls = clamp(250 * k, 150, 280), xs = w * 0.6, xs0 = xs - Ls / 2, xs1 = xs + Ls / 2, nS = 12;
      const xsS = []; for (let i = 0; i < nS; i++) xsS.push(xs0 + (i + 0.5) * Ls / nS);
      const range = Math.min(w * 0.3, 280 * k), xf = xs0 - 14 - (1 - S.x) * range; // right face of the moving source
      const by = Math.min(hu - 56 * k - 20, cy + ry + 80 * k), gr = clamp(46 * k, 30, 52);
      const fieldA = clamp(0.15 + 0.85 * (S.cs === 3 ? S.I1 : (S.cs === 2 ? 1 : 1) * gx(S.x) * 1.4), 0, 1);
      // secondary coil back halves
      solenoidBack(g, xs0, xs1, cy, ry, 16, { pal: 'copper', core: false });
      if (S.cs === 1) {
        const ml = 170 * k; glowField(g, xf - ml, cy, xf, cy, 22 * k + 4, 0.95, S.t); magnet(g, xf - ml, xf, cy, 22 * k + 4, 'S', k);
        H.text(g, 'ساق مغناطيسية', xf - ml / 2, cy - 22 * k - fs(k, 16), { s: fs(k, 12), c: '#fca5a5' });
      } else {
        // primary (electromagnet): smaller coil; in part 3 it sits inside the secondary
        const Lp = S.cs === 3 ? Ls * 1.25 : 130 * k, xp1 = S.cs === 3 ? xs1 - Ls * 0.15 : xf, xp0 = xp1 - Lp, rp = ry * 0.52, nP = 10, xsP = [];
        for (let i = 0; i < nP; i++) xsP.push(xp0 + (i + 0.5) * Lp / nP);
        solenoidBack(g, xp0, xp1, cy, rp, 14, { pal: 'gold' });
        glowField(g, xp0, cy, xp1, cy, rp, S.cs === 3 ? S.I1 : 0.95, S.t, { n: 4 });
        solenoidFront(g, xp0, xp1, cy, rp, 14, { pal: 'gold', on: S.I1 });
        if (S.I1 > 0.02) {
          H.text(g, 'N', xp1 + 8, cy - rp - 10, { s: fs(k, 15), c: '#f87171', dir: 'ltr' }); H.text(g, 'S', xp0 - 8, cy - rp - 10, { s: fs(k, 15), c: '#60a5fa', dir: 'ltr' }); }
        H.text(g, S.cs === 3 ? 'الملف الابتدائي (داخل الثانوي)' : 'الملف الابتدائي (مغناطيس كهربائي)', (xp0 + xp1) / 2 - (S.cs === 3 ? Ls * 0.35 : 0), cy - (S.cs === 3 ? ry : rp) - fs(k, 34), { s: fs(k, 12), c: '#fbbf24' });
        // its battery (moves with it in part 2; fixed with a switch in part 3)
        const bx = S.cs === 3 ? xp0 + 30 * k : (xp0 + xp1) / 2, bby = by;
        line(g, [[xsP[0], cy + rp], [xsP[0], bby], [bx - 12, bby]], '#a5b4fc', 2);
        if (S.cs === 3) { const s0 = bx + 14, s1 = Math.min(xsP[nP - 1] - 10, bx + 70 * k); battery(g, bx, bby, k, '', false); swDraw(g, s0, bby, s1, S.closed); line(g, [[s1, bby], [xsP[nP - 1], bby], [xsP[nP - 1], cy + rp]], '#a5b4fc', 2);
          H.text(g, S.closed ? 'المفتاح مغلق' : 'المفتاح مفتوح', (s0 + s1) / 2, bby + fs(k, 26), { s: fs(k, 12), c: '#e2e8f0' }); }
        else { battery(g, bx, bby, k, '', false); line(g, [[bx + 8, bby], [xsP[nP - 1], bby], [xsP[nP - 1], cy + rp]], '#a5b4fc', 2); }
      }
      // secondary front halves + galvanometer
      solenoidFront(g, xs0, xs1, cy, ry, 16, { pal: 'copper', core: false, on: Math.abs(S.fr) });
      H.text(g, 'الملف الثانوي', xs, cy - ry - fs(k, 16), { s: fs(k, 13), c: '#34d399' });
      const gxp = xs1 + 70 * k > w - gr - 10 ? xs : xs1 + 30 * k + gr;
      line(g, [[xsS[0], cy + ry], [xsS[0], by + gr * 0.9], [gxp - gr, by + gr * 0.9]], '#a5b4fc', 2); line(g, [[xsS[nS - 1], cy + ry], [xsS[nS - 1], by - gr * 1.2], [gxp, by - gr * 1.2], [gxp, by - gr * 0.95]], '#a5b4fc', 2);
      galv(g, gxp, by, gr, S.fr, 'كلفانوميتر', '', k);
      // induced pole on the face of the secondary (Lenz)
      if (Math.abs(S.fr) > 0.06) { const p = S.dphi > 0 ? 'N' : 'S'; H.text(g, p, xs0 - 6, cy + ry + fs(k, 18), { s: fs(k, 17), c: p === 'N' ? '#f87171' : '#60a5fa', dir: 'ltr' }); H.text(g, 'قطب متولد', xs0 - 6, cy + ry + fs(k, 36), { s: 11, c: '#fca5a5' }); }
      M.phi.textContent = S.phi.toFixed(3); M.d.textContent = S.dphi.toFixed(2); M.i.textContent = (S.fr * 60).toFixed(1);
      drawRoll(G, roll, S.t, [{ i: 1, c: '#34d399', lab: 'قراءة الكلفانوميتر' }], { yl: 'I (μA)', min: 20 });
      const mv = S.mo !== 'still', defl = Math.abs(S.fr) > 0.05;
      if (S.cs === 1) cap(!mv ? (defl ? 'توقفت الساق ← يعود المؤشر إلى الصفر.' : '<b>أولاً</b> – الشكل (11-a): الساق المغناطيسية <b>ساكنة</b> نسبة للملف ← مؤشر الكلفانوميتر يبقى عند <b>صفر</b> التدريجة، لا تيار في دائرة الملف. اضغط «قرّب» ثم «أبعد».')
        : S.mo === 'in' ? 'الشكل (11-b): <b>تقريب</b> الساق ← الفيض الذي يخترق الملف <b>يتزايد</b> ← ينحرف المؤشر على <b>أحد جانبي</b> الصفر (تيار محتث) رغم عدم وجود بطارية في الدائرة.' : 'الشكل (11-b): <b>إبعاد</b> الساق ← الفيض <b>يتناقص</b> ← ينحرف المؤشر <b>باتجاه معاكس</b>.');
      else if (S.cs === 2) cap(!mv ? '<b>ثانياً</b> – الشكل (11-c): الملف الابتدائي المربوط بالبطارية يعمل <b>مغناطيساً كهربائياً</b>. عندما لا توجد حركة نسبية بين الملفين يكون المؤشر عند <b>الصفر</b>. قرّبه ثم أبعده.'
        : S.mo === 'in' ? 'تقريب الملف الابتدائي من وجه الثانوي ← الفيض يتزايد ← ينحرف المؤشر على أحد جانبي الصفر.' : 'إبعاد الملف الابتدائي ← الفيض يتناقص ← ينحرف المؤشر <b>باتجاه معاكس</b>.');
      else cap(defl ? (S.dphi > 0 ? 'لحظة <b>إغلاق</b> المفتاح: التيار في الابتدائي ينمو ← الفيض في الثانوي يتزايد ← ينحرف المؤشر على أحد جانبي الصفر.' : 'لحظة <b>فتح</b> المفتاح: التيار يتلاشى ← الفيض يتناقص ← ينحرف المؤشر <b>باتجاه معاكس</b>.')
        : S.closed ? 'المفتاح <b>مغلق</b> والتيار ثابت ← الفيض ثابت ← لا تيار محتث، المؤشر عند <b>الصفر</b>. افتح المفتاح الآن.' : '<b>ثالثاً</b> – الشكل (11-d): الملف الابتدائي <b>داخل</b> الثانوي وكلاهما ثابت. أغلق المفتاح ثم افتحه وراقب المؤشر: ينحرف <b>فقط في لحظتي</b> الإغلاق والفتح وباتجاهين متعاكسين.');
    }
    return { step, draw };
  }

  // =====================================================================================  soft-iron rod pushed into a coil in a DC circuit with a lamp (ch2 Q1 choice 5, fig 61)
  function iron(api, ui, pre) {
    const cap = capper(api);
    const V = 6, Rt = 6, L0 = 0.4, MU = 9;
    const S = { f: 0, mo: 'still', sp: 0.55, closed: true, I: V / Rt, lam: L0 * V / Rt, t: 0, emf: 0, base: V / Rt };
    const roll = Roll(6);
    const rm = ui.row(), bm = {};
    bm.in = ui.button(rm, '⬅ أدخل ساق الحديد', '', () => setMo('in'));
    bm.out = ui.button(rm, '➡ أخرج الساق', '', () => setMo('out'));
    const bSw = ui.button(null, '', 'gold wide', () => { S.closed = !S.closed; syncSw(); });
    ui.slider('سرعة إدخال الساق', 0.15, 1.2, 0.05, S.sp, v => (v * 40).toFixed(0) + ' cm/s', v => { S.sp = v; });
    const M = ui.meters([['I', 'تيار الدائرة I'], ['L', 'معامل الحث الذاتي للملف L'], ['e', 'ε المحتثة في الملف'], ['b', 'توهج المصباح (نسبة للأصلي)']]);
    const G = ui.graph();
    ui.note('<b>الجواب (b) يقل:</b> إدخال ساق الحديد المطاوع يزيد النفوذية فيزداد الفيض الذي يخترق الملف، فتتولد في الملف <b>في أثناء دخول الساق</b> قوة دافعة كهربائية محتثة <b>تعاكس الفولطية الموضوعة</b> (قانون لنز) فيقل التيار ويقل توهج المصباح. وبعد توقف الساق يعود التوهج كما كان.');
    function setMo(m) { S.mo = m; bm.in.classList.toggle('on', m === 'in'); bm.out.classList.toggle('on', m === 'out'); }
    function syncSw() { bSw.textContent = S.closed ? '⏏ افتح المفتاح' : '⏎ أغلق المفتاح'; bSw.classList.toggle('on', S.closed); }
    syncSw(); if (P(pre, 'motion', '') === 'in') setMo('in');
    const Lf = f => L0 * (1 + (MU - 1) * f);
    function step(dt) {
      S.t += dt; const n = 20, h = dt / n, f0 = S.f;
      for (let i = 0; i < n; i++) {
        if (S.mo === 'in') { S.f = Math.min(1, S.f + S.sp * 0.55 * h); if (S.f >= 1) setMo('still'); }
        else if (S.mo === 'out') { S.f = Math.max(0, S.f - S.sp * 0.55 * h); if (S.f <= 0) setMo('still'); }
        const L = Lf(S.f);
        if (S.closed) { S.lam += (V - S.I * Rt) * h; S.I = S.lam / L; }
        else { S.I = Math.max(0, S.I - S.I * h / 0.01); S.lam = S.I * L; }
      }
      const L = Lf(S.f), dL = (Lf(S.f) - Lf(f0)) / dt; S.emf = S.closed ? -(S.I * dL) : 0; void L;
      roll.push(S.t, [S.I]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu), cx = w * 0.5, cy = Math.max(120, hu * 0.33);
      const Lc = clamp(300 * k, 200, 360), ry = clamp(56 * k, 36, 64), x0 = cx - Lc / 2, x1 = cx + Lc / 2, nT = 18, pitch = Lc / nT;
      const In = clamp(S.I / S.base, 0, 1.6), Ln = Lf(S.f) / Lf(1);
      // field lines strength ~ flux (L·I)
      solenoidBack(g, x0, x1, cy, ry, nT, { core: false, pal: 'gold' });
      const rr = ry * 0.5, rl = Lc * 1.05, rx0 = x0 + 6 + (1 - S.f) * (Lc + 40 * k), rx1 = rx0 + rl;
      glowField(g, x0, cy, x1, cy, ry * 0.8, clamp(0.25 + 0.75 * Ln * In, 0, 1) * (S.I > 0.01 ? 1 : 0), S.t, { n: clamp(Math.round(2 + 4 * Ln), 2, 6) });
      // iron rod (inside part drawn between back and front halves)
      const rg = g.createLinearGradient(0, cy - rr, 0, cy + rr); rg.addColorStop(0, '#374151'); rg.addColorStop(0.3, '#d1d5db'); rg.addColorStop(0.6, '#6b7280'); rg.addColorStop(1, '#1f2937');
      g.fillStyle = rg; g.fillRect(rx0, cy - rr, rl, 2 * rr); g.fillStyle = '#4b5563'; g.beginPath(); g.ellipse(rx1, cy, rr * 0.28, rr, 0, 0, 7); g.fill();
      solenoidFront(g, x0, x1, cy, ry, nT, { core: false, pal: 'gold', on: clamp(In, 0, 1) });
      g.save(); g.beginPath(); g.rect(x1 + ry * 0.3, cy - rr - 2, w, 2 * rr + 4); g.clip(); g.fillStyle = rg; g.fillRect(rx0, cy - rr, rl, 2 * rr); g.restore();
      g.fillStyle = '#4b5563'; g.beginPath(); g.ellipse(rx1, cy, rr * 0.28, rr, 0, 0, 7); g.fill();
      H.text(g, 'ساق من الحديد المطاوع', Math.min(w - 90, Math.max(x1 + 70, (Math.max(rx0, x1) + rx1) / 2)), cy - rr - fs(k, 16), { s: fs(k, 12.5), c: '#d1d5db' });
      if (S.mo !== 'still') H.arrow(g, rx1 + 16, cy, rx1 + 16 + (S.mo === 'in' ? -40 : 40) * k, cy, '#e2e8f0', 3, 10);
      H.text(g, 'ملف محلزن مجوف L', cx, cy - ry - fs(k, 18), { s: fs(k, 13), c: '#fbbf24' });
      // series circuit: battery, switch, lamp, resistor
      const yB = Math.min(hu - 54 * k, cy + ry + 150 * k), xa = x0 + pitch / 2, xb = x1 - pitch / 2, xl = Math.max(30, x0 - 50 * k), xr = Math.min(w - 30, x1 + 50 * k);
      line(g, [[xa, cy + ry], [xa, cy + ry + 18 * k], [xl, cy + ry + 18 * k], [xl, yB]], '#a5b4fc', 2);
      line(g, [[xb, cy + ry], [xb, cy + ry + 18 * k], [xr, cy + ry + 18 * k], [xr, yB]], '#a5b4fc', 2);
      const xBat = xl + (xr - xl) * 0.16, xSw0 = xl + (xr - xl) * 0.3, xSw1 = xl + (xr - xl) * 0.42, xLamp = xl + (xr - xl) * 0.6, xR0 = xl + (xr - xl) * 0.74, xR1 = xl + (xr - xl) * 0.88, lr = 15 * k + 5;
      line(g, [[xl, yB], [xBat - 8, yB]], '#a5b4fc', 2); battery(g, xBat, yB, k, V + ' V'); line(g, [[xBat + 6, yB], [xSw0, yB]], '#a5b4fc', 2);
      swDraw(g, xSw0, yB, xSw1, S.closed); H.text(g, 'مفتاح', (xSw0 + xSw1) / 2, yB + fs(k, 22), { s: fs(k, 12), c: '#e2e8f0' });
      line(g, [[xSw1, yB], [xLamp - lr, yB]], '#a5b4fc', 2); lamp(g, xLamp, yB, lr, clamp(Math.pow(S.I / S.base, 2), 0, 1.6), '255,214,102'); line(g, [[xLamp + lr, yB], [xR0, yB]], '#a5b4fc', 2);
      H.text(g, 'مصباح', xLamp, yB + lr + fs(k, 14), { s: fs(k, 12), c: '#fde68a' });
      g.strokeStyle = '#e2e8f0'; g.lineWidth = 2; g.beginPath(); g.moveTo(xR0, yB); const zn = 6; for (let i = 1; i < 2 * zn; i++) g.lineTo(xR0 + (xR1 - xR0) * i / (2 * zn), yB + (i % 2 ? -8 : 8)); g.lineTo(xR1, yB); g.stroke();
      H.text(g, 'R', (xR0 + xR1) / 2, yB + fs(k, 22), { s: fs(k, 13), c: '#e2e8f0', dir: 'ltr' }); line(g, [[xR1, yB], [xr, yB]], '#a5b4fc', 2);
      // current dots
      if (S.I > 0.02) dotsOnPath(g, [[xBat + 6, yB], [xr, yB], [xr, cy + ry + 18 * k], [xb, cy + ry + 18 * k]], S.t * 60 * S.I, 'rgba(250,204,21,.9)', 10);
      // induced emf label
      if (Math.abs(S.emf) > 0.05) { const opp = S.emf < 0; H.text(g, `ε محتثة = ${S.emf.toFixed(2)} V  ${opp ? '(تعاكس الفولطية الموضوعة)' : '(باتجاه الفولطية الموضوعة)'}`, cx, cy + ry + fs(k, 40), { s: fs(k, 13), c: opp ? '#f87171' : '#4ade80' }); }
      M.I.textContent = fmt(S.I, 'A'); M.L.textContent = Lf(S.f).toFixed(2) + ' H'; M.e.textContent = S.emf.toFixed(2) + ' V'; M.b.textContent = (Math.pow(S.I / S.base, 2) * 100).toFixed(0) + ' %';
      drawRoll(G, roll, S.t, [{ i: 1, c: '#facc15', lab: 'I (A)' }], { yl: 'I (A)', pos: 1, min: 1.2 });
      if (!S.closed) cap('المفتاح <b>مفتوح</b> ← لا تيار والمصباح مطفأ. أغلق المفتاح.');
      else if (S.mo === 'in') cap('<b>في أثناء دخول الساق:</b> تزداد النفوذية فيزداد الفيض الذي يخترق الملف ← تتولد في الملف قوة دافعة كهربائية محتثة <b>تعاكس الفولطية الموضوعة</b> (قانون لنز) ← <b>يقل التيار ويقل توهج المصباح</b>.');
      else if (S.mo === 'out') cap('<b>في أثناء إخراج الساق:</b> يتناقص الفيض ← تتولد ε محتثة <b>باتجاه</b> الفولطية الموضوعة لتعاكس النقصان ← يزداد التيار لحظياً فيزداد التوهج.');
      else if (Math.abs(S.I - S.base) > 0.01) cap('توقفت الساق ← الفيض يتجه نحو الثبات ← تتلاشى ε المحتثة ويعود التيار إلى <bdi dir="ltr">V/R</bdi>.');
      else cap(S.f > 0.5 ? 'الساق ساكنة داخل الملف ← الفيض <b>ثابت</b> ← لا ε محتثة ← التيار <bdi dir="ltr">I = V/R</bdi> والتوهج عاد كما كان (لاحظ خطوط المجال أكثف بوجود الحديد). أخرج الساق.' : 'المفتاح <b>مغلق</b> والتيار ثابت ← توهج المصباح ثابت. اضغط «أدخل ساق الحديد» وراقب المصباح والأميتر.');
    }
    return { step, draw };
  }

  // =====================================================================================  self induction (RL + neon lamp)
  function self(api, ui, pre) {
    const cap = capper(api);
    const sw = P(pre, 'sw', 'on') === 'off' ? 'off' : 'on';
    const S = { L: clamp(+P(pre, 'L', 5), 0.1, 20), R: clamp(+P(pre, 'R', 10), 1, 100), V: clamp(+P(pre, 'V', 9), 1, 24), closed: sw === 'off', i: 0, eL: 0, t: 0, auto: sw === 'on' ? 0.5 : 1.2, lit: false, glow: 0, peak: 0, Vn: 0, dis: 0 };
    const RON = 400, VSTRIKE = 80, VOFF = 60;
    if (S.closed) S.i = S.V / S.R;
    const rI = Roll(5), rV = Roll(5);
    const row = ui.row();
    const bSw = ui.button(row, '', 'wide', () => toggle());
    ui.slider('معامل الحث الذاتي L', 0.1, 20, 0.1, S.L, v => v.toFixed(1) + ' H', v => { S.L = v; });
    ui.slider('مقاومة الدائرة R', 1, 100, 1, S.R, v => v + ' Ω', v => { S.R = v; });
    ui.slider('فولطية البطارية V', 1, 24, 0.5, S.V, v => v.toFixed(1) + ' V', v => { S.V = v; });
    function toggle() { S.closed = !S.closed; S.auto = -1; if (!S.closed && S.i > 1e-4) { S.lit = true; S.peak = S.i * RON; S.dis = 0; } sync(); }
    function sync() { bSw.textContent = S.closed ? '⏏ افتح المفتاح' : '⏎ أغلق المفتاح'; bSw.className = 'ph-btn wide ' + (S.closed ? 'on' : 'go'); }
    sync();
    const M = ui.meters([['i', 'التيار I'], ['im', 'التيار النهائي V/R'], ['tau', 'ثابت الزمن τ = L/R'], ['e', 'ε محتثة ذاتية = −L ΔI/Δt'], ['vn', 'فولطية مصباح النيون'], ['u', 'الطاقة المختزنة ½LI²']]);
    const G1 = ui.graph(), G2 = ui.graph();
    ui.note('<b>نشاط وزاري:</b> مصباح نيون يحتاج نحو <b>80 V</b> ليتوهج، مربوط على التوازي مع ملف وبطارية <b>9 V</b>. لحظة الإغلاق لا يتوهج (9 V لا تكفي)، ولحظة <b>الفتح</b> يتوهج بضوء ساطع لبرهة: لأن التيار يتلاشى بسرعة كبيرة فتتولد في الملف ε<sub>ind</sub> = −L ΔI/Δt كبيرة جداً تعاكس التلاشي. <b>نمو التيار بطيء</b> (τ = L/R) و<b>تلاشيه سريع</b>. الطاقة ½LI² المختزنة في المجال المغناطيسي هي التي تشعل المصباح.');
    function step(dt) {
      S.t += dt;
      if (S.auto > 0) { S.auto -= dt; if (S.auto <= 0) toggle(); }
      const n = 40, h = dt / n; const i0 = S.i;
      for (let j = 0; j < n; j++) {
        if (S.closed) { const inf = S.V / S.R; S.i = inf + (S.i - inf) * Math.exp(-S.R / S.L * h); S.Vn = S.V; }
        else if (S.lit) { S.i *= Math.exp(-(S.R + RON) / S.L * h); S.Vn = S.i * RON; if (S.Vn < VOFF) { S.lit = false; S.i = 0; } }
        else { S.i = 0; S.Vn = 0; }
      }
      const di = (S.i - i0) / dt; S.eL = -S.L * di;
      if (S.closed) S.eL = -(S.V - S.R * S.i); // exact instantaneous value while closed
      else if (S.lit) S.eL = S.i * (S.R + RON);
      S.glow = Math.max(S.lit ? clamp(S.Vn / 200, 0.5, 1.3) : 0, S.glow - dt * 2.5);
      S.dis += dt;
      rI.push(S.t, [S.i]); rV.push(S.t, [S.closed ? S.eL : (S.lit ? S.eL : 0)]);
    }
    function draw(g, w, h) {
      g.clearRect(0, 0, w, h);
      const hu = h - capHeight(api), k = K(w, hu);
      const xL = w * 0.16, xR = w * 0.84, yT = Math.max(96, hu * 0.2), yB = Math.min(hu - 40 * k, hu * 0.78), cx = w * 0.5;
      // top branch: coil between xL and xR ; neon below the coil in parallel ; bottom branch: battery + switch + ammeter
      const ry = clamp(26 * k, 16, 32), x0 = cx - 120 * k - 20, x1 = cx + 120 * k + 20, nT = clamp(Math.round(S.L * 1.2) + 6, 6, 26), xs = []; for (let i = 0; i < nT; i++) xs.push(x0 + (i + 0.5) * (x1 - x0) / nT);
      const iN = clamp(S.i / 2, 0, 1);
      solenoidBack(g, x0, x1, yT, ry, nT, { core: S.L > 2 });
      glowField(g, x0, yT, x1, yT, ry * 0.85, iN, S.t, { n: 3 });
      solenoidFront(g, x0, x1, yT, ry, nT, { core: S.L > 2, on: iN });
      { const lw = 190 * Math.max(0.8, k); g.fillStyle = 'rgba(8,12,32,.82)'; H.rr(g, cx - lw / 2, yT - ry - 30, lw, 26, 8); g.fill(); }
      H.text(g, `ملف L = ${S.L.toFixed(1)} H , R = ${S.R} Ω`, cx, yT - ry - 16, { s: fs(k, 13), c: '#fbbf24', dir: 'rtl' });
      line(g, [[xs[0], yT], [xL, yT], [xL, yB]], '#a5b4fc', 2); line(g, [[xs[nT - 1], yT], [xR, yT], [xR, yB]], '#a5b4fc', 2);
      // neon branch (parallel to coil)
      const yN = (yT + yB) / 2, nw = 34 * k + 8;
      line(g, [[xL, yN], [cx - nw, yN]], '#a5b4fc', 2); line(g, [[cx + nw, yN], [xR, yN]], '#a5b4fc', 2);
      g.fillStyle = '#e2e8f0'; g.beginPath(); g.arc(xL, yN, 3.5, 0, 7); g.arc(xR, yN, 3.5, 0, 7); g.fill();
      const gl = S.glow;
      if (gl > 0.02) { const gr = g.createRadialGradient(cx, yN, 2, cx, yN, nw * (1.5 + 2.5 * gl)); gr.addColorStop(0, `rgba(255,120,40,${Math.min(1, gl)})`); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cx, yN, nw * (1.5 + 2.5 * gl), 0, 7); g.fill(); }
      H.rr(g, cx - nw, yN - 14 * k - 4, 2 * nw, 28 * k + 8, 14 * k + 4); g.fillStyle = gl > 0.02 ? `rgba(255,140,60,${0.3 + 0.6 * Math.min(1, gl)})` : 'rgba(148,163,184,.12)'; g.fill(); g.strokeStyle = '#e2e8f0'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = '#cbd5e1'; g.fillRect(cx - nw * 0.6, yN - 2, nw * 0.45, 4); g.fillRect(cx + nw * 0.15, yN - 2, nw * 0.45, 4);
      H.text(g, 'مصباح نيون (يحتاج 80 V)', cx, yN + 14 * k + 18, { s: fs(k, 12), c: '#fdba74' });
      // battery + switch + ammeter on bottom
      const gR = clamp(30 * k, 24, 36), ax = xR - 70 * k - 30;
      line(g, [[xL, yB], [cx - 110 * k - 20, yB]], '#a5b4fc', 2); battery(g, cx - 110 * k - 6, yB, k, S.V.toFixed(1) + ' V');
      line(g, [[cx - 110 * k + 8, yB], [cx - 20, yB]], '#a5b4fc', 2); swDraw(g, cx - 20, yB, cx + 30, S.closed); H.text(g, 'مفتاح', cx + 5, yB + 22, { s: fs(k, 12), c: '#e2e8f0' });
      line(g, [[cx + 30, yB], [ax - gR, yB]], '#a5b4fc', 2); line(g, [[ax + gR, yB], [xR, yB]], '#a5b4fc', 2);
      galv(g, ax, yB, gR, S.closed ? S.i / Math.max(0.05, S.V / S.R) * 0.9 : 0, 'أميتر', S.closed ? fmt(S.i, 'A') : '0 A', k, true);
      // emf indicator next to coil
      const eAbs = Math.abs(S.eL);
      if (eAbs > 0.05) { H.text(g, `ε = ${fmt(S.eL, 'V')}`, cx, yT + ry + 16, { s: fs(k, 14), c: S.closed ? '#93c5fd' : '#fdba74', dir: 'ltr' }); H.text(g, S.closed ? 'تعاكس نمو التيار' : 'تعاكس تلاشي التيار', cx, yT + ry + 34, { s: fs(k, 12), c: S.closed ? '#93c5fd' : '#fdba74' }); }
      if (!S.closed && S.dis < 1.6 && S.peak > 0) { H.text(g, S.peak > VSTRIKE ? 'أعظم فولطية على المصباح (أكبر من 80 V فيتوهج):' : 'أعظم فولطية على المصباح (أقل من 80 V فلا يتوهج):', cx, yN - 14 * k - 36, { s: fs(k, 12), c: '#fde68a' }); H.text(g, `≈ ${S.peak.toFixed(0)} V`, cx, yN - 14 * k - 18, { s: fs(k, 14), c: '#fde68a', dir: 'ltr' }); }
      const tau = S.L / S.R;
      M.i.textContent = fmt(S.i, 'A'); M.im.textContent = fmt(S.V / S.R, 'A'); M.tau.textContent = fmt(tau, 's'); M.e.textContent = fmt(S.eL, 'V'); M.vn.textContent = S.closed ? fmt(S.V, 'V') : fmt(S.Vn, 'V'); M.u.textContent = fmt(0.5 * S.L * S.i * S.i, 'J');
      drawRoll(G1, rI, S.t, [{ i: 1, c: '#4ade80', lab: 'I (A)' }], { yl: 'I (A)', pos: 1, min: Math.max(0.05, S.V / S.R) });
      drawRoll(G2, rV, S.t, [{ i: 1, c: '#fdba74', lab: 'ε الذاتية (V)' }], { yl: 'ε (V)', min: S.V });
      if (S.closed && S.i < 0.97 * S.V / S.R) cap(`لحظة <b>الإغلاق</b>: التيار لا يقفز فوراً إلى V/R بل <b>ينمو ببطء</b> لأن الملف يولد ε محتثة ذاتية <b>تعاكس نمو التيار</b> (لنز). <bdi dir="ltr">τ = L/R = ${tau.toFixed(2)} s</bdi>. مصباح النيون لا يتوهج لأن فولطية البطارية ${S.V} V أقل من 80 V.`);
      else if (S.closed) cap(`التيار <b>ثابت</b> <bdi dir="ltr">= V/R = ${(S.V / S.R).toFixed(2)} A</bdi> ← لا تغير في الفيض ← ε الذاتية = 0. الطاقة المختزنة في المجال المغناطيسي للملف <bdi dir="ltr">½LI² = ${(0.5 * S.L * S.i * S.i).toFixed(3)} J</bdi>. افتح المفتاح الآن!`);
      else if (S.lit || S.glow > 0.05) cap(`لحظة <b>الفتح</b>: التيار يتلاشى بسرعة كبيرة فيولد الملف <b>ε كبيرة جداً</b> (<bdi dir="ltr">≈ ${S.peak.toFixed(0)} V</bdi>) تعاكس التلاشي وتحاول إدامة التيار عبر مصباح النيون، فيتوهج بضوء ساطع <b>لبرهة قصيرة</b> مستهلكاً الطاقة ½LI² المختزنة.`);
      else if (S.peak > 0 && S.dis < 3) cap(S.peak < VSTRIKE ? `التيار كان صغيراً (<bdi dir="ltr">${(S.peak / RON).toFixed(2)} A</bdi>) فالطاقة المختزنة قليلة ولم تكفِ لإبقاء النيون متوهجاً. زد V أو قلل R.` : 'انتهى التلاشي: زمن التلاشي <b>أصغر بكثير</b> من زمن النمو (قارن المنحنيين).');
      else cap('المفتاح مفتوح ولا تيار. <b>أغلق المفتاح</b> وراقب نمو التيار البطيء، ثم افتحه وراقب مصباح النيون.');
    }
    return { step, draw };
  }
})();
// AC circuits (chapter 3) — real models.
// Book convention: the current is the reference  i = Im sin(ωt),  v = Vm sin(ωt + Φ),  tanΦ = (XL − XC)/R.
// XL = 2πfL, XC = 1/(2πfC), Z = √(R² + (XL − XC)²), Ieff = Im/√2, Pav = Ieff² R = Ieff·VT·cosΦ, ωr = 1/√(LC), Δω = R/L, Qf = ωr/Δω.
// LC: L dI/dt + R I + q/C = 0 integrated numerically (slow motion). EM wave: λ = c/f, E ⊥ B ⊥ v, in phase.
// Modulation: AM s = (1 + m sin ωm t) sin ωc t ; FM instantaneous frequency fc + Δf sin ωm t, spectrum by Bessel functions Jn(β).
(function () {
  const H = PHYS.H, PI = Math.PI, TAU = 2 * PI, CL = 2.998e8;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FD = 0.4; // display (slow-motion) frequency of one AC cycle, Hz
  function si(v, u, p) {
    p = p || 3; if (!isFinite(v)) return '∞ ' + u; const a = Math.abs(v); if (a < 1e-15) return '0 ' + u;
    const P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
    for (const [s, n] of P) if (a >= s * 0.99995) return String(+(v / s).toPrecision(p)) + ' ' + n + u;
    return String(+(v / 1e-12).toPrecision(p)) + ' p' + u;
  }
  const F = x => `<span dir="ltr" style="unicode-bidi:isolate;white-space:nowrap">${x}</span>`; // isolate a formula inside Arabic text
  const degs = r => (r * 180 / PI).toFixed(1) + '°';
  function niceUp(x) { const e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
  function bottomY(api, h) { const c = api.view.querySelector('.ph-cap'); if (!c || c.style.display === 'none') return h - 8; return Math.max(h * 0.45, h - c.offsetHeight - 16); }
  // logarithmic slider (keeps an exact preset value until the user moves it)
  function logSl(ui, label, min, max, val, fmt, on) {
    const a = Math.log10(min), b = Math.log10(max);
    val = clamp(val, min, max);
    const toV = x => +Math.pow(10, a + (b - a) * x / 1000).toPrecision(3), toX = v => (Math.log10(clamp(v, min, max)) - a) / (b - a) * 1000;
    let init = val;
    const s = ui.slider(label, 0, 1000, 1, toX(val), x => fmt(init != null ? init : toV(x)), x => { const v = init != null ? init : toV(x); init = null; on(v); });
    return { set(v) { init = v; s.set(toX(v)); }, el: s.el };
  }

  // ---------- drawing helpers
  function wire(g, pts, c) { g.strokeStyle = c || '#8fa0e0'; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); }
  function elR(g, cx, y, len, glow) {
    const a = cx - len / 2, n = 6; glow = glow || 0;
    g.save(); if (glow > 0.03) { g.shadowColor = '#f97316'; g.shadowBlur = 22 * glow; }
    g.strokeStyle = glow > 0.03 ? `rgb(253,${(170 - 80 * glow) | 0},${(150 - 110 * glow) | 0})` : '#fca5a5'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(a, y);
    for (let i = 1; i < 2 * n; i++) g.lineTo(a + len * i / (2 * n), y + (i % 2 ? -8 : 8)); g.lineTo(a + len, y); g.stroke(); g.restore();
  }
  function elL(g, cx, y, len, col) { const n = 5, r = len / (2 * n), a = cx - len / 2; g.strokeStyle = col || '#93c5fd'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(a, y); for (let k = 0; k < n; k++) g.arc(a + r + 2 * r * k, y, r, PI, 0); g.stroke(); }
  function elC(g, cx, y, len, q) { // q in [-1,1]: +q means left plate positive
    const gap = 6, ph = 18; wire(g, [[cx - len / 2, y], [cx - gap, y]]); wire(g, [[cx + gap, y], [cx + len / 2, y]]);
    g.strokeStyle = '#86efac'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(cx - gap, y - ph); g.lineTo(cx - gap, y + ph); g.moveTo(cx + gap, y - ph); g.lineTo(cx + gap, y + ph); g.stroke();
    const n = Math.round(Math.min(1, Math.abs(q || 0)) * 3);
    for (let k = 0; k < n; k++) { const yy = y - ph + (k + .5) * 2 * ph / n; H.text(g, q > 0 ? '+' : '−', cx - gap - 8, yy, { s: 12, c: q > 0 ? '#f87171' : '#60a5fa' }); H.text(g, q > 0 ? '−' : '+', cx + gap + 8, yy, { s: 12, c: q > 0 ? '#60a5fa' : '#f87171' }); }
  }
  function elSrc(g, x, y, r) {
    g.fillStyle = '#0b1023'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#fde68a'; g.lineWidth = 2.2; g.stroke();
    g.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24, xx = x - r * .6 + 1.2 * r * u, yy = y - r * .38 * Math.sin(u * TAU); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  }
  function elMeter(g, x, y, r, letter, col) { g.fillStyle = '#06091a'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); H.text(g, letter, x, y + 1, { s: Math.round(r * 1.0), c: col, dir: 'ltr' }); }
  function elLamp(g, x, y, r, b) {
    g.fillStyle = '#0b1023'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.save(); g.shadowColor = '#fde047'; g.shadowBlur = 45 * b; g.fillStyle = `rgba(253,224,71,${0.06 + 0.9 * b})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore();
    g.strokeStyle = '#fde68a'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(x - r * .5, y + r * .4); g.lineTo(x - r * .2, y - r * .35); g.lineTo(x + r * .2, y + r * .3); g.lineTo(x + r * .5, y - r * .4); g.stroke();
  }
  function pathPos(pts, u) {
    let tot = 0; const L = [];
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); L.push(l); tot += l; }
    let s = (((u % 1) + 1) % 1) * tot, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
    const a = pts[i], b = pts[(i + 1) % pts.length], f = L[i] ? s / L[i] : 0; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  }
  function drawDots(g, pts, us, a) { if (a < 0.02) return; g.fillStyle = `rgba(56,189,248,${clamp(0.35 + a, 0, 1)})`; for (const u of us) { const p = pathPos(pts, u); g.beginPath(); g.arc(p[0], p[1], 3, 0, 7); g.fill(); } }
  function moveDots(us, v) { for (let k = 0; k < us.length; k++) us[k] = (((us[k] + v) % 1) + 1) % 1; }
  const mkDots = n => Array.from({ length: n }, (_, i) => i / n);

  // series circuit: comps drawn on the top side, AC source at the bottom, ammeter on the right side, optional lamp on the left side.
  function loop(g, bx, by, bw, bh, comps, o) {
    o = o || {};
    const L = bx + bw * 0.1, R = bx + bw * 0.9, T = by + Math.max(66, bh * 0.4), B = by + bh * 0.84;
    const n = comps.length, seg = (R - L) / n, len = Math.min(seg * 0.6, 80), sr = clamp(bh * 0.1, 12, 22), mx = (L + R) / 2;
    let x = L;
    comps.forEach((c, i) => { c.cx = L + seg * (i + .5); wire(g, [[x, T], [c.cx - len / 2, T]]); x = c.cx + len / 2; });
    wire(g, [[x, T], [R, T], [R, B], [mx + sr, B]]); wire(g, [[mx - sr, B], [L, B], [L, T], [L + 0.01, T]]);
    comps.forEach(c => {
      if (c.k === 'R') elR(g, c.cx, T, len, c.glow); else if (c.k === 'L') elL(g, c.cx, T, len); else elC(g, c.cx, T, len, c.q);
      H.text(g, c.lab, c.cx, T - 28, { s: 13, c: c.col || '#c7d2fe', dir: 'ltr' });
      if (c.txt) H.text(g, c.txt, c.cx, T - 46, { s: 12, c: '#4ade80', dir: 'ltr' });
      if (c.sub) H.text(g, c.sub, c.cx, T + 28, { s: 12, c: '#94a3b8', dir: 'ltr' });
    });
    elSrc(g, mx, B, sr); if (o.src) H.text(g, o.src, mx, B - sr - 11, { s: 12, c: '#fde68a', dir: 'ltr' });
    const my = (T + B) / 2, mr = clamp(bh * 0.07, 10, 15);
    elMeter(g, R, my, mr, 'A', '#4ade80'); if (o.amm) H.text(g, o.amm, R - mr - 6, my, { s: 12, c: '#4ade80', a: 'right', dir: 'ltr' });
    if (o.lamp != null) { elLamp(g, L, my, mr + 3, o.lamp); H.text(g, 'مصباح', L + mr + 8, my, { s: 11, c: '#fde68a', a: 'left' }); }
    return [[L, T], [R, T], [R, B], [L, B]];
  }
  // phasor diagram. list: {a (rad, ccw), len (0..1), c, lab, o:[ox,oy] optional start (normalized), dash}
  function phasors(g, cx, cy, R, list, o) {
    o = o || {};
    g.strokeStyle = '#26305a'; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
    g.strokeStyle = '#4b5789'; g.beginPath(); g.moveTo(cx - R - 6, cy); g.lineTo(cx + R + 6, cy); g.moveTo(cx, cy + R + 6); g.lineTo(cx, cy - R - 6); g.stroke();
    H.text(g, 'X', cx + R + 14, cy, { s: 11, c: '#7f8bbd', dir: 'ltr' }); H.text(g, 'Y', cx, cy - R - 14, { s: 11, c: '#7f8bbd', dir: 'ltr' });
    for (const p of list) {
      const ox = cx + (p.o ? p.o[0] * R : 0), oy = cy - (p.o ? p.o[1] * R : 0);
      const x = ox + p.len * R * Math.cos(p.a), y = oy - p.len * R * Math.sin(p.a);
      if (o.proj && !p.o && !p.noproj) { g.save(); g.setLineDash([3, 3]); g.strokeStyle = p.c; g.globalAlpha = .55; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(cx, y); g.stroke(); g.restore(); g.fillStyle = p.c; g.beginPath(); g.arc(cx, y, 3.5, 0, 7); g.fill(); }
      if (p.len * R > 4) { if (p.dash) { g.save(); g.setLineDash([5, 4]); H.arrow(g, ox, oy, x, y, p.c, 1.6, 7); g.restore(); } else H.arrow(g, ox, oy, x, y, p.c, p.w || 2.6, 9); }
      if (p.lab) H.text(g, p.lab, x + 15 * Math.cos(p.a), y - 13 * Math.sin(p.a), { s: 12, c: p.c, dir: 'ltr' });
    }
    if (o.rot) { g.strokeStyle = '#64748b'; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, R * 0.28, -0.2, -1.2, true); g.stroke(); H.text(g, 'ω', cx + R * .3, cy - R * .3, { s: 12, c: '#94a3b8', dir: 'ltr' }); }
  }
  // oscilloscope. tr: {f(u) -> normalized value (u in 0..1 across the screen), c, lab, w, dash, fill}
  function scope(g, x, y, w, h, tr, o) {
    o = o || {};
    g.fillStyle = '#060a1c'; H.rr(g, x, y, w, h, 10); g.fill(); g.strokeStyle = '#25305e'; g.lineWidth = 1; g.stroke();
    g.strokeStyle = '#141d44'; g.beginPath();
    for (let i = 1; i < 10; i++) { const xx = x + w * i / 10; g.moveTo(xx, y); g.lineTo(xx, y + h); }
    for (let j = 1; j < 6; j++) { const yy = y + h * j / 6; g.moveTo(x, yy); g.lineTo(x + w, yy); } g.stroke();
    const ym = y + h / 2, A = h * 0.4; g.strokeStyle = '#34427a'; g.beginPath(); g.moveTo(x, ym); g.lineTo(x + w, ym); g.stroke();
    const N = Math.max(80, Math.floor(w / 1.5));
    tr.forEach(t => {
      const P = []; for (let k = 0; k <= N; k++) { const u = k / N; P.push([x + u * w, ym - A * clamp(t.f(u), -1.2, 1.2)]); }
      if (t.fill) { const dx = w / N + 0.6; for (const [px, py] of P) { g.fillStyle = py < ym ? 'rgba(74,222,128,.22)' : 'rgba(248,113,113,.25)'; g.fillRect(px, Math.min(py, ym), dx, Math.abs(py - ym)); } }
      if (t.hline != null) { g.save(); g.setLineDash([6, 4]); g.strokeStyle = t.c; g.lineWidth = 1.5; const yy = ym - A * t.hline; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); g.restore(); return; }
      g.save(); g.strokeStyle = t.c; g.lineWidth = t.w || 2; if (t.dash) g.setLineDash(t.dash); g.globalAlpha = t.alpha || 1;
      g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore();
    });
    g.font = '700 12px Cairo,system-ui,sans-serif'; let lx = x + 10, ly = y + 13;
    tr.forEach(t => { if (!t.lab) return; const tw = g.measureText(t.lab).width; if (lx + tw > x + w - 8) { lx = x + 10; ly += 16; } g.fillStyle = 'rgba(6,10,28,.75)'; g.fillRect(lx - 3, ly - 8, tw + 6, 16); H.text(g, t.lab, lx, ly, { s: 12, c: t.c, a: 'left', dir: 'ltr' }); lx += tw + 16; });
    if (o.foot && w > 330) H.text(g, o.foot, x + w - 10, y + h - 11, { s: 11, c: '#7f8bbd', a: 'right' });
    if (o.cursor) { g.strokeStyle = 'rgba(250,204,21,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + w - 1, y + 4); g.lineTo(x + w - 1, y + h - 4); g.stroke(); }
  }
  function box(g, x, y, w, h, title) { g.fillStyle = 'rgba(8,12,32,.55)'; H.rr(g, x, y, w, h, 12); g.fill(); g.strokeStyle = '#212b58'; g.lineWidth = 1; g.stroke(); if (title) H.text(g, title, x + w - 10, y + 13, { s: 12, c: '#8b97c9', a: 'right' }); }
  function line(P, pts, c, w, dash) { const g = P.g; g.save(); g.strokeStyle = c; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); let st = false; pts.forEach(([x, y]) => { if (!isFinite(y)) { st = false; return; } const X = P.X(x), Y = P.Y(y); st ? g.lineTo(X, Y) : g.moveTo(X, Y); st = true; }); g.stroke(); g.restore(); }
  function sample(fn, x0, x1, n) { const a = []; for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n; a.push([x, fn(x)]); } return a; }
  function dot(P, x, y, c) { P.g.fillStyle = c; P.g.beginPath(); P.g.arc(P.X(x), P.Y(y), 4.5, 0, 7); P.g.fill(); P.g.strokeStyle = '#fff'; P.g.lineWidth = 1; P.g.stroke(); }
  // standard layout: two boxes on top, scope below
  function layout(api, w, h, frac) {
    const top = 46, yb = bottomY(api, h);
    if (w < 560) { const H1 = (yb - top) * 0.5, sp = w * 0.42, y2 = top + H1 + 6, h2 = yb - y2; return { top, yb, H1, sp, narrow: 1, B: [8, top, w - 16, H1], A: [8, y2, sp - 10, h2], S: [sp + 2, y2, w - sp - 10, h2] }; }
    const H1 = (yb - top) * (frac || 0.56), sp = w * 0.46;
    return { top, yb, H1, sp, A: [8, top, sp - 12, H1], B: [sp, top, w - sp - 8, H1], S: [8, top + H1 + 8, w - 16, yb - top - H1 - 8] };
  }

  PHYS.register('ac', {
    title: 'محاكي التيار المتناوب', sub: 'المقاومة والمحث والمتسعة · RLC · الرنين · القدرة · الاهتزاز الكهرومغناطيسي · الموجات والتضمين',
    modes: [['single', 'عنصر منفرد'], ['rlc', 'دائرة RLC'], ['reson', 'الرنين والتنغيم'], ['power', 'القدرة'], ['lc', 'دائرة LC'], ['emwave', 'الموجة الكهرومغناطيسية'], ['mod', 'التضمين AM/FM']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      const F = { single, rlc, reson, power, lc, emwave, mod }[mode] || single;
      return F(api, ui, pre);
    },
  });

  // ====================================================== 1) single element
  function single(api, ui, pre) {
    const S = { el: ['R', 'L', 'C'].includes(pre.el) ? pre.el : 'R', f: pre.f ?? 50, Vm: pre.Vm ?? 100, R: pre.R ?? 100, L: pre.L ?? 300, C: pre.C ?? 30, th: 0 };
    const us = mkDots(22); let sR, sL, sC;
    const vis = () => { if (!sR) return; sR.el.style.display = S.el === 'R' ? '' : 'none'; sL.el.style.display = S.el === 'L' ? '' : 'none'; sC.el.style.display = S.el === 'C' ? '' : 'none'; };
    ui.select('الحمل في الدائرة', [['R', 'مقاومة صرف R'], ['L', 'محث صرف L'], ['C', 'متسعة ذات سعة صرف C']], S.el, k => { S.el = k; vis(); });
    sR = ui.slider('المقاومة R', 10, 500, 5, S.R, v => v + ' Ω', v => S.R = v);
    sL = ui.slider('معامل الحث الذاتي L', 10, 1000, 10, S.L, v => v + ' mH', v => S.L = v);
    sC = ui.slider('سعة المتسعة C', 1, 200, 1, S.C, v => v + ' µF', v => S.C = v);
    vis();
    logSl(ui, 'تردد المصدر f', 1, 2000, S.f, v => v + ' Hz', v => S.f = v);
    ui.slider('الفولطية العظمى للمصدر Vm', 10, 325, 5, S.Vm, v => v + ' V', v => S.Vm = v);
    const M = ui.meters([['X', 'المعاكسة (R أو XL أو XC)'], ['Im', 'التيار الأعظم Im'], ['Ie', 'قراءة الأميتر Ieff'], ['Ve', 'قراءة الفولطميتر Veff'], ['ph', 'فرق الطور Φ'], ['P', 'القدرة المتوسطة Pav']]);
    const G = ui.graph();
    ui.note('<b>سؤال وزاري:</b> لماذا يقل توهج المصباح المربوط مع محث عند زيادة التردد ويزداد مع المتسعة؟ لأن XL = 2πfL تزداد مع التردد بينما XC = 1/(2πfC) تقل. وفي التيار المستمر (f = 0): XL = 0 و XC = ∞ فالمتسعة <b>تمنع</b> مرور التيار المستمر.');
    const calc = () => { const w = TAU * S.f, X = S.el === 'R' ? S.R : S.el === 'L' ? w * S.L * 1e-3 : 1 / (w * S.C * 1e-6), ph = S.el === 'R' ? 0 : S.el === 'L' ? PI / 2 : -PI / 2; return { w, X, Im: S.Vm / X, ph }; };
    return {
      step(dt) { S.th += TAU * FD * dt; const c = calc(); moveDots(us, -Math.sin(S.th) * clamp(c.Im / (S.Vm / 60), 0.15, 1.6) * dt * 0.12); },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h); const c = calc(), Lo = layout(api, w, h), Ie = c.Im / Math.SQRT2;
        const nm = { R: 'R', L: 'L', C: 'C' }[S.el];
        box(g, ...Lo.A, 'المخطط الطوري'); box(g, ...Lo.B, 'الدائرة');
        const [ax, ay, aw, ah] = Lo.A, R0 = Math.max(20, Math.min(aw, ah) * 0.36);
        phasors(g, ax + aw / 2, ay + ah / 2 + 8, R0, [{ a: S.th + c.ph, len: 1, c: '#facc15', lab: 'Vm' }, { a: S.th, len: 0.7, c: '#f472b6', lab: 'Im' }], { proj: 1, rot: 1 });
        const [bx, by, bw, bh] = Lo.B, X = c.X;
        const pts = loop(g, bx, by, bw, bh, [{ k: S.el, lab: nm + (S.el === 'R' ? ' = ' + S.R + ' Ω' : S.el === 'L' ? ' = ' + S.L + ' mH' : ' = ' + S.C + ' µF'), sub: S.el === 'R' ? '' : (S.el === 'L' ? 'XL = ' : 'XC = ') + si(X, 'Ω'), q: S.el === 'C' ? Math.sin(S.th + c.ph) : 0, glow: S.el === 'R' ? Math.pow(Math.sin(S.th), 2) * clamp(c.Im / 2, 0.2, 1) : 0 }],
          { src: 'f = ' + S.f + ' Hz', amm: si(Ie, 'A'), lamp: clamp(Ie / (S.Vm / Math.SQRT2 / 60), 0, 1) });
        drawDots(g, pts, us, Math.abs(Math.sin(S.th)));
        const [sx, sy, sw, sh] = Lo.S, cyc = 2.5;
        scope(g, sx, sy, sw, sh, [
          { f: u => Math.sin(S.th - (1 - u) * cyc * TAU + c.ph), c: '#facc15', lab: 'v = Vm sin(ωt + Φ)   Vm = ' + S.Vm + ' V' },
          { f: u => 0.7 * Math.sin(S.th - (1 - u) * cyc * TAU), c: '#f472b6', lab: 'i = Im sin(ωt)   Im = ' + si(c.Im, 'A') },
        ], { foot: 'T = ' + si(1 / S.f, 's') + ' · 1 div = ' + si(cyc / S.f / 10, 's') + ' · عرض بطيء', cursor: 1 });
        M.X.textContent = si(X, 'Ω'); M.Im.textContent = si(c.Im, 'A'); M.Ie.textContent = si(Ie, 'A'); M.Ve.textContent = (S.Vm / Math.SQRT2).toFixed(1) + ' V';
        M.ph.textContent = S.el === 'R' ? '0°' : S.el === 'L' ? '+90°' : '−90°'; M.P.textContent = S.el === 'R' ? si(Ie * Ie * S.R, 'W') : '0 W';
        api.cap(S.el === 'R' ? `<b>مقاومة صرف</b>: الفولطية والتيار <b>بطور واحد</b> ${F('(Φ = 0)')} فيبلغان الصفر والقيمة العظمى معاً. المقاومة لا تعتمد على التردد، فتغيير f لا يغير قراءة الأميتر (${si(Ie, 'A')}).`
          : S.el === 'L' ? `<b>محث صرف</b>: متجه الفولطية <b>يتقدم</b> على متجه التيار بـ π/2، لأن القوة الدافعة الكهربائية المحتثة الذاتية تعاكس تغير التيار. رادة الحث ${F('XL = 2πfL = <b>' + si(X, 'Ω') + '</b>')} تزداد بزيادة التردد ف<b>يقل التيار</b> ويخفت المصباح.`
            : `<b>متسعة ذات سعة صرف</b>: متجه التيار <b>يتقدم</b> على متجه الفولطية بـ π/2 (التيار أعظم لحظة تكون الشحنة صفراً). رادة السعة ${F('XC = 1/(2πfC) = <b>' + si(X, 'Ω') + '</b>')} تقل بزيادة التردد ف<b>يزداد التيار</b> ويتوهج المصباح أكثر.`);
        const fx = niceUp(Math.max(10, 2.5 * S.f)), ymax = Math.max(X * 1.8, S.el === 'R' ? S.R * 2 : 10);
        const P = H.plot(G, { x0: 0, x1: fx, y0: 0, y1: ymax, xl: 'f (Hz)', yl: (S.el === 'R' ? 'R' : S.el === 'L' ? 'XL' : 'XC') + ' (Ω)', xt: [fx / 2, fx] });
        const fn = S.el === 'R' ? (() => S.R) : S.el === 'L' ? (f => TAU * f * S.L * 1e-3) : (f => f > 0 ? Math.min(ymax * 1.2, 1 / (TAU * f * S.C * 1e-6)) : NaN);
        line(P, sample(fn, fx / 400, fx, 200), S.el === 'R' ? '#fca5a5' : S.el === 'L' ? '#93c5fd' : '#86efac', 2.2); dot(P, S.f, Math.min(X, ymax), '#facc15');
      },
    };
  }

  // ====================================================== 2) series RLC
  function rlcCalc(S) {
    const w = TAU * S.f, XL = w * S.L * 1e-3, XC = 1 / (w * S.C * 1e-6), Z = Math.hypot(S.R, XL - XC), ph = Math.atan2(XL - XC, S.R);
    return { w, XL, XC, Z, ph, Im: S.Vm / Z, f0: 1 / (TAU * Math.sqrt(S.L * 1e-3 * S.C * 1e-6)) };
  }
  function natureTxt(ph) { return Math.abs(ph) < 0.02 ? 'مقاومة صرف (رنين)' : ph > 0 ? 'خواص حثية' : 'خواص سعوية'; }
  function rlc(api, ui, pre) {
    const S = { R: pre.R ?? 40, L: pre.L ?? 100, C: pre.C ?? 50, f: pre.f ?? 50, Vm: pre.Vm ?? 100, th: 0, spin: true };
    const us = mkDots(26);
    ui.slider('المقاومة R', 1, 500, 1, S.R, v => v + ' Ω', v => S.R = v);
    ui.slider('معامل الحث الذاتي L', 1, 1000, 1, S.L, v => v + ' mH', v => S.L = v);
    ui.slider('سعة المتسعة C', 1, 200, 1, S.C, v => v + ' µF', v => S.C = v);
    const fsl = logSl(ui, 'تردد المصدر f', 5, 2000, S.f, v => v + ' Hz', v => S.f = v);
    ui.slider('الفولطية العظمى للمصدر Vm', 10, 325, 5, S.Vm, v => v + ' V', v => S.Vm = v);
    const r = ui.row();
    const bSpin = ui.button(r, '⏸ ثبّت المتجهات', '', () => { S.spin = !S.spin; bSpin.textContent = S.spin ? '⏸ ثبّت المتجهات' : '▶ دوّر المتجهات'; bSpin.classList.toggle('on', !S.spin); });
    ui.button(r, '🎯 اضبط على الرنين', 'gold', () => { fsl.set(+rlcCalc(S).f0.toPrecision(3)); });
    const M = ui.meters([['XL', 'رادة الحث XL'], ['XC', 'رادة السعة XC'], ['Z', 'الممانعة Z'], ['I', 'التيار المؤثر Ieff'], ['VR', 'VR (مؤثرة)'], ['VL', 'VL (مؤثرة)'], ['VC', 'VC (مؤثرة)'], ['VT', 'VT (مؤثرة)'], ['ph', 'زاوية فرق الطور Φ'], ['n', 'خواص الدائرة']]);
    const G = ui.graph();
    ui.note('<b>سؤال وزاري:</b> لماذا لا تساوي VT المجموع الجبري VR + VL + VC؟ لأن الفولطيات ليست بطور واحد، فتُجمع <b>اتجاهياً</b>: VT² = VR² + (VL − VC)². وقد تكون VL أو VC أكبر من فولطية المصدر نفسها!');
    return mk();
    function mk() {
      return {
        step(dt) { S.th += TAU * FD * dt; const c = rlcCalc(S); moveDots(us, -Math.sin(S.th) * clamp(c.Im / 2, 0.15, 1.6) * dt * 0.12); },
        draw(g, w, h) {
          g.clearRect(0, 0, w, h); const c = rlcCalc(S), Lo = layout(api, w, h), Im = c.Im, Ie = Im / Math.SQRT2;
          const VR = Im * S.R, VL = Im * c.XL, VC = Im * c.XC, vmax = Math.max(VR, VL, VC, S.Vm);
          box(g, ...Lo.A, S.spin ? 'المخطط الطوري (يدور)' : 'المخطط الطوري (التيار مرجع)'); box(g, ...Lo.B, 'الدائرة');
          const [ax, ay, aw, ah] = Lo.A, R0 = Math.max(20, Math.min(aw, ah) * 0.36), a0 = S.spin ? S.th : 0, n = x => x / vmax;
          const list = [{ a: a0, len: n(VR), c: '#fca5a5', lab: 'VR' }, { a: a0 + PI / 2, len: n(VL), c: '#93c5fd', lab: 'VL' }, { a: a0 - PI / 2, len: n(VC), c: '#86efac', lab: 'VC' }];
          if (!S.spin) list.push({ a: (VL >= VC ? PI / 2 : -PI / 2), len: n(Math.abs(VL - VC)), c: '#c4b5fd', o: [n(VR), 0], dash: 1, lab: '' });
          list.push({ a: a0 + c.ph, len: n(S.Vm), c: '#facc15', lab: 'VT', w: 3.2 }, { a: a0, len: 0.35, c: '#f472b6', lab: 'I', w: 1.8, noproj: 1 });
          phasors(g, ax + aw / 2, ay + ah / 2 + 8, R0, list, { proj: S.spin, rot: S.spin });
          if (!S.spin && Math.abs(c.ph) > 0.05) { const cx = ax + aw / 2, cy = ay + ah / 2 + 8; g.strokeStyle = '#facc15'; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, R0 * 0.22, 0, -c.ph, c.ph > 0); g.stroke(); H.text(g, 'Φ', cx + R0 * 0.3 * Math.cos(c.ph / 2), cy - R0 * 0.3 * Math.sin(c.ph / 2), { s: 12, c: '#facc15', dir: 'ltr' }); }
          const [bx, by, bw, bh] = Lo.B, e = Math.SQRT1_2;
          const pts = loop(g, bx, by, bw, bh, [
            { k: 'R', lab: 'R', txt: (VR * e).toFixed(1) + ' V', col: '#fca5a5', glow: Math.pow(Math.sin(S.th), 2) * clamp(Ie / 2, 0.15, 1) },
            { k: 'L', lab: 'L', txt: (VL * e).toFixed(1) + ' V', col: '#93c5fd' },
            { k: 'C', lab: 'C', txt: (VC * e).toFixed(1) + ' V', col: '#86efac', q: Math.sin(S.th - PI / 2) }], { src: 'VT = ' + (S.Vm * e).toFixed(1) + ' V · ' + S.f + ' Hz', amm: si(Ie, 'A') });
          drawDots(g, pts, us, Math.abs(Math.sin(S.th)));
          const [sx, sy, sw, sh] = Lo.S, cyc = 2, sc = 1 / vmax, T = u => S.th - (1 - u) * cyc * TAU;
          scope(g, sx, sy, sw, sh, [
            { f: u => sc * VR * Math.sin(T(u)), c: '#fca5a5', lab: 'vR', w: 1.5 },
            { f: u => sc * VL * Math.sin(T(u) + PI / 2), c: '#93c5fd', lab: 'vL', w: 1.5 },
            { f: u => sc * VC * Math.sin(T(u) - PI / 2), c: '#86efac', lab: 'vC', w: 1.5 },
            { f: u => sc * S.Vm * Math.sin(T(u) + c.ph), c: '#facc15', lab: 'vT = vR + vL + vC', w: 2.8 },
            { f: u => 0.45 * Math.sin(T(u)), c: '#f472b6', lab: 'i', w: 1.5, dash: [5, 4] },
          ], { foot: 'T = ' + si(1 / S.f, 's') + ' · عرض بطيء', cursor: 1 });
          M.XL.textContent = si(c.XL, 'Ω'); M.XC.textContent = si(c.XC, 'Ω'); M.Z.textContent = si(c.Z, 'Ω'); M.I.textContent = si(Ie, 'A');
          M.VR.textContent = (VR * e).toFixed(1) + ' V'; M.VL.textContent = (VL * e).toFixed(1) + ' V'; M.VC.textContent = (VC * e).toFixed(1) + ' V'; M.VT.textContent = (S.Vm * e).toFixed(1) + ' V';
          M.ph.textContent = (c.ph >= 0 ? '+' : '') + degs(c.ph); M.n.textContent = natureTxt(c.ph);
          api.cap(Math.abs(c.ph) < 0.02 ? `<b>رنين كهربائي</b>: ${F('XL = XC')} فـ ${F('VL = VC')} تلغي إحداهما الأخرى، الممانعة ${F('Z = R')} أقل ما يمكن، والتيار أعظم، والفولطية الكلية بطور واحد مع التيار ${F('(Φ = 0)')}.`
            : c.ph > 0 ? `${F('XL (' + si(c.XL, 'Ω') + ') > XC (' + si(c.XC, 'Ω') + ') ⇒ VL > VC')}: الدائرة ذات <b>خواص حثية</b>، متجه الفولطية الكلية <b>يتقدم</b> على متجه التيار بزاوية ${F('Φ = ' + degs(c.ph))} موجبة. ${F('tanΦ = (XL − XC)/R')}.`
              : `${F('XC (' + si(c.XC, 'Ω') + ') > XL (' + si(c.XL, 'Ω') + ') ⇒ VC > VL')}: الدائرة ذات <b>خواص سعوية</b>، متجه الفولطية الكلية <b>يتأخر</b> عن متجه التيار بزاوية ${F('Φ = ' + degs(c.ph))} سالبة. زد التردد لتقترب من الرنين ${F('(f₀ = ' + si(c.f0, 'Hz') + ')')}.`);
          const fx = niceUp(Math.max(2.2 * S.f, 2 * c.f0)), ym = Math.max(3 * S.R, 1.6 * c.Z, 50);
          const P = H.plot(G, { x0: 0, x1: fx, y0: 0, y1: ym, xl: 'f (Hz)', yl: 'Ω', xt: [fx / 2, fx] });
          const x0 = fx / 300;
          line(P, sample(() => S.R, x0, fx, 2), '#fca5a5', 1.5, [4, 3]);
          line(P, sample(f => TAU * f * S.L * 1e-3, x0, fx, 100), '#93c5fd', 1.5);
          line(P, sample(f => Math.min(ym * 1.3, 1 / (TAU * f * S.C * 1e-6)), x0, fx, 300), '#86efac', 1.5);
          line(P, sample(f => Math.min(ym * 1.3, Math.hypot(S.R, TAU * f * S.L * 1e-3 - 1 / (TAU * f * S.C * 1e-6))), x0, fx, 300), '#facc15', 2.4);
          dot(P, S.f, Math.min(c.Z, ym), '#facc15');
          H.text(P.g, 'Z', P.X(fx) - 10, P.Y(Math.min(ym, Math.hypot(S.R, TAU * fx * S.L * 1e-3 - 1 / (TAU * fx * S.C * 1e-6)))) + 10, { s: 11, c: '#facc15', dir: 'ltr' });
        },
      };
    }
  }

  // ====================================================== 3) resonance & tuning
  const STATIONS = [[160, 'محطة 1', '#f472b6'], [250, 'محطة 2', '#38bdf8'], [400, 'محطة 3', '#a3e635']];
  function reson(api, ui, pre) {
    const VT = 10; // effective emf of the oscillator / each station
    const S = { R: pre.R ?? 10, L: pre.L ?? 50, C: pre.C ?? 20, f: pre.f ?? 120, th: 0, sweep: -1, pts: [], pins: [] };
    const I = (f, s) => { s = s || S; const w = TAU * f; return VT / Math.hypot(s.R, w * s.L * 1e-3 - 1 / (w * s.C * 1e-6)); };
    ui.slider('المقاومة R', 1, 200, 1, S.R, v => v + ' Ω', v => S.R = v);
    ui.slider('معامل الحث الذاتي L', 5, 500, 1, S.L, v => v + ' mH', v => S.L = v);
    ui.slider('سعة المتسعة C (مفتاح التنغيم)', 1, 100, 0.5, S.C, v => v + ' µF', v => S.C = v);
    const fsl = logSl(ui, 'تردد المذبذب f', 20, 2000, S.f, v => v + ' Hz', v => { S.f = v; if (S.sweep < 0) S.pts.push([v, I(v)]); });
    const r = ui.row();
    ui.button(r, '🔍 امسح الترددات', 'gold', () => { S.sweep = 0; S.pts = []; });
    ui.button(r, '🎯 اضبط على f₀', '', () => { S.sweep = -1; const f0 = 1 / (TAU * Math.sqrt(S.L * S.C * 1e-9)); fsl.set(+f0.toPrecision(3)); });
    const r2 = ui.row();
    ui.button(r2, '📌 ثبّت المنحني', '', () => { S.pins.push({ R: S.R, L: S.L, C: S.C }); if (S.pins.length > 3) S.pins.shift(); });
    ui.button(r2, '🧹 امسح', '', () => { S.pins = []; S.pts = []; });
    const M = ui.meters([['f0', 'تردد الرنين fr'], ['w0', 'ωr = 1/√(LC)'], ['Q', 'عامل النوعية Qf'], ['dw', 'نطاق التردد Δω = R/L'], ['I', 'قراءة الأميتر Ieff'], ['Z', 'الممانعة Z'], ['XL', 'XL'], ['XC', 'XC']]);
    const G = ui.graph();
    ui.note('المذبذب فولطيته المؤثرة ثابتة 10 V. <b>جرّب:</b> امسح الترددات وراقب نقاط المنحني، ثم <b>ثبّت المنحني</b> وصغّر R: يصبح المنحني <b>أكثر حدة</b> ويصغر Δω ويزداد Qf فيصبح المستقبل أكثر <b>انتقائية</b>. غيّر C لتنغيم المستقبل على محطة أخرى. المنحني في الأسفل: القدرة المتوسطة مقابل ω مع نقطتي نصف القدرة ω₁ و ω₂.');
    return {
      step(dt) {
        S.th += TAU * FD * dt;
        if (S.sweep >= 0) { S.sweep += dt / 7; const f = 20 * Math.pow(100, Math.min(1, S.sweep)); S.f = +f.toPrecision(3); S.pts.push([S.f, I(S.f)]); if (S.sweep >= 1) { S.sweep = -1; fsl.set(S.f); } }
        if (S.pts.length > 400) S.pts.shift();
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const top = 46, yb = bottomY(api, h), f0 = 1 / (TAU * Math.sqrt(S.L * S.C * 1e-9)), w0 = TAU * f0, dw = S.R / (S.L * 1e-3), Qf = w0 / dw;
        const narrow = w < 640, H1 = (yb - top) * 0.66;
        const px = 8 + (narrow ? 34 : 50), pw = w - 16 - (narrow ? 44 : 64), py = top + 8, ph = H1 - 40;
        box(g, 8, top, w - 16, H1, narrow ? '' : 'منحني الرنين: التيار المؤثر مقابل التردد');
        const lx = f => px + (Math.log10(f) - Math.log10(20)) / 2 * pw;
        let ymax = VT / S.R; S.pins.forEach(p => ymax = Math.max(ymax, VT / p.R)); ymax *= 1.12;
        const ly = v => py + ph - clamp(v / ymax, 0, 1.05) * ph;
        // grid
        g.strokeStyle = '#1a2450'; g.lineWidth = 1; g.beginPath();
        [20, 50, 100, 200, 500, 1000, 2000].forEach(f => { g.moveTo(lx(f), py); g.lineTo(lx(f), py + ph); H.text(g, f >= 1000 ? f / 1000 + 'k' : String(f), lx(f), py + ph + 11, { s: 11, c: '#7f8bbd', dir: 'ltr' }); });
        g.stroke(); g.strokeStyle = '#8b97c9'; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + ph); g.lineTo(px + pw, py + ph); g.stroke();
        H.text(g, 'f (Hz)', px + pw - 4, py + ph + 25, { s: 11, c: '#aab6e8', a: 'right', dir: 'ltr' }); H.text(g, 'Ieff (A)', px + 4, py + 6, { s: 11, c: '#aab6e8', a: 'left', dir: 'ltr' });
        [0.5, 1].forEach(k => H.text(g, (ymax * k).toPrecision(2), px - 4, ly(ymax * k), { s: 10, c: '#7f8bbd', a: 'right', dir: 'ltr' }));
        // stations
        STATIONS.forEach(([fs, , col]) => { g.save(); g.setLineDash([3, 4]); g.strokeStyle = col; g.globalAlpha = .45; g.beginPath(); g.moveTo(lx(fs), py); g.lineTo(lx(fs), py + ph); g.stroke(); g.restore(); });
        const curve = (s, col, wd, dash) => { g.save(); g.strokeStyle = col; g.lineWidth = wd; if (dash) g.setLineDash(dash); g.beginPath(); for (let k = 0; k <= 400; k++) { const f = 20 * Math.pow(100, k / 400), X = lx(f), Y = ly(I(f, s)); k ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); g.restore(); };
        S.pins.forEach((p, i) => { curve(p, ['#64748b', '#7c3aed', '#0e7490'][i], 1.5, [5, 4]); });
        curve(S, 'rgba(250,204,21,.35)', 2);
        S.pts.forEach(([f, v]) => { g.fillStyle = '#facc15'; g.beginPath(); g.arc(lx(f), ly(v), 2.6, 0, 7); g.fill(); });
        // half-power points (I = Imax/√2)
        const s1 = -dw / 2 + Math.sqrt(dw * dw / 4 + w0 * w0), s2 = dw / 2 + Math.sqrt(dw * dw / 4 + w0 * w0), f1 = Math.max(20, (s1) / TAU), f2 = Math.min(2000, s2 / TAU), Ih = VT / S.R / Math.SQRT2;
        g.save(); g.strokeStyle = '#fb923c'; g.lineWidth = 1.5; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(lx(f1), ly(Ih)); g.lineTo(lx(f2), ly(Ih)); g.stroke(); g.restore();
        if (f0 > 20 && f0 < 2000) { H.text(g, 'fr = ' + si(f0, 'Hz'), lx(f0), ly(VT / S.R) - 10, { s: 12, c: '#facc15', dir: 'ltr' }); }
        // operating point
        const Ic = I(S.f); g.fillStyle = '#fff'; g.beginPath(); g.arc(lx(S.f), ly(Ic), 6, 0, 7); g.fill(); g.strokeStyle = '#f472b6'; g.lineWidth = 2; g.stroke();
        g.strokeStyle = 'rgba(244,114,182,.5)'; g.beginPath(); g.moveTo(lx(S.f), ly(Ic)); g.lineTo(lx(S.f), py + ph); g.stroke();
        // radio strip
        const ry = top + H1 + 8, rh = yb - ry; box(g, 8, ry, w - 16, rh, 'المستقبل الراديوي (الدائرة المهتزة)');
        const dy = ry + Math.min(34, rh * 0.32);
        g.strokeStyle = '#475569'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, dy); g.lineTo(px + pw, dy); g.stroke();
        const Ist = STATIONS.map(([fs]) => I(fs)); const best = Math.max(...Ist), Imx = VT / S.R;
        STATIONS.forEach(([fs, nm, col], i) => {
          const x = lx(fs); g.fillStyle = col; g.beginPath(); g.moveTo(x, dy - 7); g.lineTo(x - 6, dy - 16); g.lineTo(x + 6, dy - 16); g.fill();
          if (!narrow) H.text(g, nm, x, dy + 13, { s: 11, c: col }); H.text(g, narrow ? String(fs) : fs + ' Hz', x, narrow ? dy + 13 : dy + 27, { s: 11, c: col, dir: 'ltr' });
          const bh = Math.max(2, (rh - 78) * Ist[i] / Imx), bx = x - 14, by = ry + rh - 8 - bh;
          if (rh > 84) { g.fillStyle = col; g.globalAlpha = .85; g.fillRect(bx, by, 28, bh); g.globalAlpha = 1; }
        });
        if (f0 > 20 && f0 < 2000) { g.strokeStyle = '#ef4444'; g.lineWidth = 3; g.beginPath(); g.moveTo(lx(f0), dy - 18); g.lineTo(lx(f0), dy + 4); g.stroke(); }
        const order = Ist.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
        const clear = order[0][0] > 3 * order[1][0] && order[0][0] > 0.3 * Imx;
        if (rh > 70) H.text(g, 'شدة الإشارة المستقبلة', px + 6, ry + rh - 14, { s: 11, c: '#94a3b8', a: 'left' });
        // meters
        const wv = TAU * S.f, XL = wv * S.L * 1e-3, XC = 1 / (wv * S.C * 1e-6);
        M.f0.textContent = si(f0, 'Hz'); M.w0.textContent = si(w0, 'rad/s'); M.Q.textContent = Qf.toPrecision(3); M.dw.textContent = si(dw, 'rad/s');
        M.I.textContent = si(Ic, 'A'); M.Z.textContent = si(VT / Ic, 'Ω'); M.XL.textContent = si(XL, 'Ω'); M.XC.textContent = si(XC, 'Ω');
        const at = Math.abs(S.f / f0 - 1) < 0.02;
        const st = clear ? `المستقبل منغَّم على <b>${STATIONS[order[0][1]][1]}</b> وتُسمع بوضوح.` : order[0][0] > 0.3 * Imx ? '<b>تداخل</b>: تُسمع أكثر من محطة معاً لأن المنحني عريض (Qf صغير) — صغّر R.' : 'لا توجد محطة عند تردد الرنين — غيّر C.';
        api.cap((S.sweep >= 0 ? 'جارٍ مسح الترددات… ' : at ? `<b>رنين</b>: ${F('f = fr')} فـ ${F('XL = XC')} والممانعة ${F('Z = R')} والتيار <b>أعظم</b> (${si(Ic, 'A')}). ` : S.f < f0 ? `${F('f < fr ⇒ XC > XL')} فالدائرة <b>سعوية</b> والتيار أصغر. ` : `${F('f > fr ⇒ XL > XC')} فالدائرة <b>حثية</b> والتيار أصغر. `) + st + ' ' + F('Qf = ωr/Δω = ' + Qf.toPrecision(3)));
        // Pav vs ω near resonance
        const a0 = Math.max(0, w0 - 4 * dw), a1 = w0 + 4 * dw, Pm = VT * VT / S.R;
        const P = H.plot(G, { x0: a0, x1: a1, y0: 0, y1: Pm * 1.15, xl: 'ω (rad/s)', yl: 'Pav (W)', xt: [Math.round(w0)] });
        line(P, sample(x => { const z2 = S.R * S.R + Math.pow(x * S.L * 1e-3 - 1 / (x * S.C * 1e-6), 2); return x > 0 ? VT * VT * S.R / z2 : 0; }, Math.max(a0, 1e-3), a1, 300), '#facc15', 2.2);
        line(P, [[s1, 0], [s1, Pm / 2], [s2, Pm / 2], [s2, 0]], '#fb923c', 1.3, [4, 3]);
        H.text(P.g, 'ω₁', P.X(s1) - 8, P.Y(Pm / 2) - 8, { s: 10, c: '#fb923c', dir: 'ltr' }); H.text(P.g, 'ω₂', P.X(s2) + 8, P.Y(Pm / 2) - 8, { s: 10, c: '#fb923c', dir: 'ltr' });
        H.text(P.g, 'Δω', (P.X(s1) + P.X(s2)) / 2, P.Y(Pm / 2) + 10, { s: 10, c: '#fb923c', dir: 'ltr' });
        if (wv >= a0 && wv <= a1) dot(P, wv, Ic * Ic * S.R, '#f472b6');
      },
    };
  }

  // ====================================================== 4) power
  const LOADS = [['RLC', 'R – L – C'], ['R', 'مقاومة صرف'], ['L', 'محث صرف'], ['C', 'متسعة صرف'], ['RL', 'R – L'], ['RC', 'R – C']];
  function power(api, ui, pre) {
    const S = { R: pre.R ?? 40, L: pre.L ?? 200, C: pre.C ?? 100, f: pre.f ?? 50, Vm: pre.Vm ?? 100, load: LOADS.some(l => l[0] === pre.load) ? pre.load : 'RLC', th: 0, hist: [] };
    const calc = (f) => {
      f = f || S.f; const w = TAU * f, hasR = /R/.test(S.load), hasL = /L/.test(S.load), hasC = /C/.test(S.load);
      const R = hasR ? S.R : 0, XL = hasL ? w * S.L * 1e-3 : 0, XC = hasC ? 1 / (w * S.C * 1e-6) : 0, Z = Math.hypot(R, XL - XC), ph = Math.atan2(XL - XC, R);
      return { R, XL, XC, Z, ph, Im: S.Vm / Z, hasR, hasL, hasC };
    };
    ui.select('نوع الحمل', LOADS, S.load, k => S.load = k);
    ui.slider('المقاومة R', 1, 500, 1, S.R, v => v + ' Ω', v => S.R = v);
    ui.slider('معامل الحث الذاتي L', 1, 1000, 1, S.L, v => v + ' mH', v => S.L = v);
    ui.slider('سعة المتسعة C', 1, 200, 1, S.C, v => v + ' µF', v => S.C = v);
    logSl(ui, 'تردد المصدر f', 5, 2000, S.f, v => v + ' Hz', v => S.f = v);
    ui.slider('الفولطية العظمى Vm', 10, 325, 5, S.Vm, v => v + ' V', v => S.Vm = v);
    const M = ui.meters([['Pr', 'القدرة الحقيقية Preal'], ['Pa', 'القدرة الظاهرية Papp'], ['pf', 'عامل القدرة pf = cosΦ'], ['ph', 'زاوية فرق الطور Φ'], ['I', 'التيار المؤثر Ieff'], ['Z', 'الممانعة Z']]);
    const G = ui.graph();
    ui.note('<b>سؤال وزاري:</b> القدرة المتوسطة في محث صرف أو متسعة صرف <b>صفر</b>: في ربع دورة يختزن العنصر الطاقة (p موجبة) وفي الربع التالي يعيدها كاملة إلى المصدر (p سالبة). المقاومة وحدها تستهلك القدرة: Preal = Ieff² R = Ieff VT cosΦ.');
    return {
      step(dt) { S.th += TAU * FD * dt; },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h); const c = calc(), Lo = layout(api, w, h, 0.5), Im = c.Im, Ie = Im / Math.SQRT2, VT = S.Vm / Math.SQRT2;
        const pf = Math.abs(Math.cos(c.ph)) < 1e-9 ? 0 : Math.cos(c.ph), Pr = Ie * VT * pf, Pa = Ie * VT, pmax = S.Vm * Im;
        const p = S.Vm * Math.sin(S.th + c.ph) * Im * Math.sin(S.th);
        // power triangle
        box(g, ...Lo.A, Lo.narrow ? '' : 'مثلث القدرة'); const [ax, ay, aw, ah] = Lo.A;
        { const sc = Math.min(aw * 0.62, ah * 0.6) / Pa, x0 = ax + aw * 0.18, y0 = ay + ah * 0.5 + (c.ph > 0 ? ah * 0.25 : -ah * 0.12);
          const x1 = x0 + Pr * sc, y1 = y0 - Pa * Math.sin(c.ph) * sc;
          H.arrow(g, x0, y0, x0 + Math.max(2, Pr * sc), y0, '#4ade80', 3, 9); g.save(); g.setLineDash([5, 4]); g.strokeStyle = '#c4b5fd'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x1, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
          H.arrow(g, x0, y0, x1, y1, '#facc15', 3, 9);
          H.text(g, 'Preal = ' + si(Pr, 'W'), x0, y0 + (c.ph >= 0 ? 15 : -14), { s: 12, c: '#4ade80', dir: 'ltr', a: 'left' });
          H.text(g, 'Papp = I·VT = ' + si(Pa, 'VA'), x0, c.ph >= 0 ? Math.min(y0, y1) - 14 : Math.max(y0, y1) + 15, { s: 12, c: '#facc15', dir: 'ltr', a: 'left' });
          if (Math.abs(c.ph) > 0.05) { g.strokeStyle = '#facc15'; g.lineWidth = 1.2; g.beginPath(); g.arc(x0, y0, 26, 0, -c.ph, c.ph > 0); g.stroke(); H.text(g, 'Φ', x0 + 36 * Math.cos(c.ph / 2), y0 - 36 * Math.sin(c.ph / 2), { s: 12, c: '#facc15', dir: 'ltr' }); }
          if (!Lo.narrow) H.text(g, 'pf = cosΦ = ' + pf.toFixed(3), ax + aw / 2, ay + ah - 14, { s: 13, c: '#e2e8f0', dir: 'ltr' });
        }
        // circuit with energy-flow arrow
        box(g, ...Lo.B, 'الدائرة وانتقال الطاقة'); const [bx, by, bw, bh] = Lo.B;
        const comps = []; if (c.hasR) comps.push({ k: 'R', lab: 'R', col: '#fca5a5', glow: Math.pow(Math.sin(S.th), 2) * clamp(Ie / 2, 0.2, 1) }); if (c.hasL) comps.push({ k: 'L', lab: 'L', col: '#93c5fd' }); if (c.hasC) comps.push({ k: 'C', lab: 'C', col: '#86efac', q: Math.sin(S.th - PI / 2) });
        const pts = loop(g, bx, by, bw, bh, comps, { src: 'VT = ' + VT.toFixed(1) + ' V', amm: si(Ie, 'A') });
        const mx = pts[0][0] * 0.72 + pts[1][0] * 0.28, yA = pts[2][1] - 12, yB = pts[0][1] + 34, pr = p / pmax;
        if (Math.abs(pr) > 0.03 && yA - yB > 16) { const col = pr > 0 ? '#4ade80' : '#f87171', lw = 2 + 6 * Math.abs(pr); pr > 0 ? H.arrow(g, mx, yA, mx, yB, col, lw, 12) : H.arrow(g, mx, yB, mx, yA, col, lw, 12); }
        if (!Lo.narrow) H.text(g, pr > 0.03 ? 'الطاقة: المصدر ← الحمل' : pr < -0.03 ? 'الطاقة تعود: الحمل ← المصدر' : '', mx + 12, (yA + yB) / 2, { s: 12, c: pr > 0 ? '#4ade80' : '#f87171', a: 'left' });
        // scope
        const [sx, sy, sw, sh] = Lo.S, cyc = 2, T = u => S.th - (1 - u) * cyc * TAU, pn = pmax ? 1 / pmax : 0;
        scope(g, sx, sy, sw, sh, [
          { f: u => pn * S.Vm * Im * Math.sin(T(u) + c.ph) * Math.sin(T(u)), c: '#e2e8f0', lab: 'p = v·i', w: 2.4, fill: 1 },
          { f: u => 0.8 * Math.sin(T(u) + c.ph), c: '#facc15', lab: 'v', w: 1.4 },
          { f: u => 0.55 * Math.sin(T(u)), c: '#f472b6', lab: 'i', w: 1.4, dash: [5, 4] },
          { f: () => 0, hline: pn * Pr, c: '#4ade80', lab: 'Pav = ' + si(Pr, 'W') },
        ], { foot: 'المساحة الخضراء: طاقة تصل الحمل · الحمراء: طاقة تعود للمصدر', cursor: 1 });
        M.Pr.textContent = si(Pr, 'W'); M.Pa.textContent = si(Pa, 'VA'); M.pf.textContent = pf.toFixed(3); M.ph.textContent = (c.ph >= 0 ? '+' : '') + degs(c.ph); M.I.textContent = si(Ie, 'A'); M.Z.textContent = si(c.Z, 'Ω');
        api.cap(S.load === 'R' || Math.abs(c.ph) < 0.02 ? `${S.load === 'R' ? 'مقاومة صرف' : 'حالة رنين'}: ${F('Φ = 0')} فعامل القدرة <b>= 1</b>، والقدرة الآنية <b>موجبة دائماً</b>: كل الطاقة تُستهلك في المقاومة حرارةً. ${F('Preal = Papp = ' + si(Pr, 'W'))}.`
          : !c.hasR ? `${S.load === 'L' ? 'محث صرف' : 'متسعة صرف'}: ${F('Φ = ' + (c.ph > 0 ? '+' : '−') + '90°')} فعامل القدرة <b>صفر</b>. المساحتان الموجبة والسالبة متساويتان: الطاقة تُختزن في ${S.load === 'L' ? 'المجال المغناطيسي' : 'المجال الكهربائي'} ثم تعود للمصدر، فالقدرة المتوسطة <b>صفر</b> رغم مرور تيار ${si(Ie, 'A')}.`
            : `${F('Φ = ' + degs(c.ph))} فعامل القدرة ${F(pf.toFixed(2))}: جزء من الطاقة يتأرجح بين المصدر و${c.ph > 0 ? 'المحث' : 'المتسعة'} (المساحة الحمراء)، والقدرة الحقيقية ${F('Preal = ' + si(Pr, 'W'))} أقل من الظاهرية ${F(si(Pa, 'VA'))}. كلما اقتربنا من الرنين يقترب pf من 1.`);
        const f0 = c.hasL && c.hasC ? 1 / (TAU * Math.sqrt(S.L * S.C * 1e-9)) : 0, fx = niceUp(Math.max(2.2 * S.f, 2 * f0, 10));
        const pv = f => { const k = calc(f); return 0.5 * S.Vm * S.Vm / k.Z * Math.cos(k.ph); };
        let ym = 0; const smp = sample(pv, fx / 300, fx, 300); smp.forEach(q => ym = Math.max(ym, q[1])); ym = Math.max(ym * 1.15, 1);
        const P = H.plot(G, { x0: 0, x1: fx, y0: 0, y1: ym, xl: 'f (Hz)', yl: 'Pav (W)', xt: [fx / 2, fx] });
        line(P, smp, '#4ade80', 2.2); dot(P, S.f, Pr, '#facc15');
      },
    };
  }

  // ====================================================== 5) LC oscillations
  function lc(api, ui, pre) {
    const V0 = 10, S = { L: pre.L ?? 100, C: pre.C ?? 10, R: pre.R ?? 2, q: 0, i: 0, t: 0, heat: 0, sw: true, hist: [], th: 0 };
    const LC = () => S.L * 1e-3 * S.C * 1e-6, T0 = () => TAU * Math.sqrt(LC());
    const charge = () => { S.q = S.C * 1e-6 * V0; S.i = 0; S.heat = 0; S.hist = []; S.t = 0; };
    charge();
    const r = ui.row();
    ui.button(r, '⚡ اشحن المتسعة (10 V)', 'gold', () => { charge(); S.sw = false; sync(); });
    const bSw = ui.button(r, '', '', () => { S.sw = !S.sw; sync(); });
    const sync = () => { bSw.textContent = S.sw ? '⏹ افتح المفتاح' : '🔀 أغلق المفتاح'; bSw.className = 'ph-btn ' + (S.sw ? 'on' : 'go'); };
    sync();
    ui.slider('معامل الحث الذاتي L', 10, 1000, 10, S.L, v => v + ' mH', v => S.L = v);
    ui.slider('سعة المتسعة C', 1, 100, 1, S.C, v => v + ' µF', v => S.C = v);
    ui.slider('مقاومة الدائرة R (الإخماد)', 0, 60, 0.5, S.R, v => v + ' Ω', v => S.R = v);
    const M = ui.meters([['f', 'التردد الطبيعي fr'], ['T', 'الزمن الدوري T'], ['q', 'الشحنة q'], ['i', 'التيار I'], ['UE', 'الطاقة الكهربائية ½q²/C'], ['UB', 'الطاقة المغناطيسية ½LI²']]);
    const G = ui.graph();
    ui.note('<b>سؤال وزاري:</b> الطاقة الكهربائية والطاقة المغناطيسية تتغير كل منهما بين الصفر والقيمة العظمى، ومجموعهما ثابت (عند إهمال المقاومة). التردد الطبيعي fr = 1/(2π√LC) — ولهذا نغيّر سعة المتسعة لتنغيم المذياع. المقاومة تحول الطاقة إلى حرارة فـ<b>تخمد</b> الاهتزازات.');
    return {
      step(dt) {
        const T = T0(); const dtp = dt * T / 3.2, n = 60, hh = dtp / n, L = S.L * 1e-3, C = S.C * 1e-6;
        if (S.sw) { for (let k = 0; k < n; k++) { S.i += hh * (-S.q / C - S.R * S.i) / L; S.q += hh * S.i; S.heat += S.i * S.i * S.R * hh; } S.t += dtp; }
        else { S.i = 0; S.t += dtp; }
        S.hist.push([S.t, S.q, S.i, 0.5 * S.q * S.q / C, 0.5 * L * S.i * S.i]);
        while (S.hist.length && S.hist[0][0] < S.t - 2.6 * T) S.hist.shift();
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const L = S.L * 1e-3, C = S.C * 1e-6, T = T0(), U0 = 0.5 * C * V0 * V0, UE = 0.5 * S.q * S.q / C, UB = 0.5 * L * S.i * S.i;
        const qm = C * V0, im = qm / Math.sqrt(L * C), qn = S.q / qm, inn = S.i / im;
        const Lo = layout(api, w, h, 0.6);
        box(g, ...Lo.B, 'دائرة الاهتزاز الكهرومغناطيسي L-C'); box(g, ...Lo.A, 'الطاقة ومماثلة ميكانيكية');
        // circuit: capacitor left vertical side, coil right vertical side, R top, switch bottom
        const [bx, by, bw, bh] = Lo.B, xl = bx + bw * 0.22, xr = bx + bw * 0.78, yt = by + Math.max(42, bh * 0.2), ybb = by + bh * 0.88, ym = (yt + ybb) / 2;
        const pg = clamp(bh * 0.09, 8, 14), pl = clamp(bw * 0.13, 22, 44), cl = clamp(bh * 0.4, 60, 150);
        wire(g, [[xl, ym - pg], [xl, yt], [xr, yt], [xr, ym - cl / 2]]); wire(g, [[xr, ym + cl / 2], [xr, ybb], [(xl + xr) / 2 + 18, ybb]]); wire(g, [[(xl + xr) / 2 - 18, ybb], [xl, ybb], [xl, ym + pg]]);
        // switch
        const sx0 = (xl + xr) / 2 - 18; g.fillStyle = '#facc15'; g.beginPath(); g.arc(sx0, ybb, 4, 0, 7); g.arc(sx0 + 36, ybb, 4, 0, 7); g.fill();
        g.strokeStyle = '#facc15'; g.lineWidth = 3; g.beginPath(); g.moveTo(sx0, ybb); S.sw ? g.lineTo(sx0 + 36, ybb) : g.lineTo(sx0 + 30, ybb - 20); g.stroke();
        // capacitor plates + E field
        const Ef = Math.abs(qn); g.strokeStyle = '#86efac'; g.lineWidth = 4; g.beginPath(); g.moveTo(xl - pl, ym - pg); g.lineTo(xl + pl, ym - pg); g.moveTo(xl - pl, ym + pg); g.lineTo(xl + pl, ym + pg); g.stroke();
        const nl = Math.round(Ef * 6); for (let k = 0; k < nl; k++) { const x = xl - pl + (k + .5) * 2 * pl / nl; g.globalAlpha = .5 + .5 * Ef; qn > 0 ? H.arrow(g, x, ym - pg + 3, x, ym + pg - 3, '#fde68a', 1.2, 4) : H.arrow(g, x, ym + pg - 3, x, ym - pg + 3, '#fde68a', 1.2, 4); g.globalAlpha = 1; }
        const nq = Math.round(Ef * 5); for (let k = 0; k < nq; k++) { const x = xl - pl + (k + .5) * 2 * pl / nq; H.text(g, qn > 0 ? '+' : '−', x, ym - pg - 9, { s: 13, c: qn > 0 ? '#f87171' : '#60a5fa' }); H.text(g, qn > 0 ? '−' : '+', x, ym + pg + 10, { s: 13, c: qn > 0 ? '#60a5fa' : '#f87171' }); }
        H.text(g, 'C', xl - pl - 12, ym, { s: 14, c: '#86efac', dir: 'ltr' });
        // coil (vertical) + B field loops
        const nt = 6, rr = cl / (2 * nt); g.strokeStyle = '#93c5fd'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xr, ym - cl / 2);
        for (let k = 0; k < nt; k++) g.arc(xr, ym - cl / 2 + rr + 2 * rr * k, rr, -PI / 2, PI / 2, false); g.stroke();
        const Bf = Math.abs(inn); if (Bf > 0.03) { g.save(); g.strokeStyle = `rgba(56,189,248,${0.15 + 0.7 * Bf})`; g.lineWidth = 1.4; for (let k = 1; k <= 3; k++) { g.beginPath(); g.ellipse(xr, ym, 14 + k * 11 * (0.4 + Bf), cl / 2 + 8 + k * 7, 0, 0, 7); g.stroke(); } g.restore(); H.arrow(g, xr, ym + (inn > 0 ? 16 : -16), xr, ym + (inn > 0 ? -16 : 16), '#38bdf8', 2, 7); H.text(g, 'B', xr + 22 + 34 * Bf, ym - cl / 2 - 4, { s: 13, c: '#38bdf8', dir: 'ltr' }); }
        H.text(g, 'L', xr + rr + 14, ym, { s: 14, c: '#93c5fd', dir: 'ltr' });
        if (S.R > 0) { elR(g, (xl + xr) / 2, yt, Math.min(60, (xr - xl) * 0.35), clamp(inn * inn * S.R / 20, 0, 1)); H.text(g, 'R = ' + S.R + ' Ω', (xl + xr) / 2, yt - 18, { s: 12, c: '#fca5a5', dir: 'ltr' }); }
        // current dots along the loop (conventional current direction: i>0 = from top plate through coil? i = dq/dt of top plate; positive i flows INTO top plate)
        if (S.sw && Math.abs(inn) > 0.02) { const pts = [[xl, ym - pg], [xl, yt], [xr, yt], [xr, ybb], [xl, ybb], [xl, ym + pg]]; S.th = ((S.th - inn * 0.012) % 1 + 1) % 1; g.fillStyle = `rgba(250,204,21,${0.4 + 0.6 * Math.abs(inn)})`;
          for (let k = 0; k < 16; k++) { const u = (k / 16 + S.th) % 1; const p = openPos(pts, u); g.beginPath(); g.arc(p[0], p[1], 3, 0, 7); g.fill(); } }
        // energy bars + spring analogy
        const [ax, ay, aw, ah] = Lo.A, bw2 = Math.min(34, aw * 0.1), base = ay + ah - 24, bhm = ah * 0.55;
        [['UE', UE / U0, '#facc15'], ['UB', UB / U0, '#38bdf8'], ['حرارة', S.heat / U0, '#f87171']].forEach(([lab, fr, col], k) => {
          const x = ax + 18 + k * (bw2 + 14); g.fillStyle = '#1e293b'; g.fillRect(x, base - bhm, bw2, bhm); g.fillStyle = col; g.fillRect(x, base - bhm * clamp(fr, 0, 1), bw2, bhm * clamp(fr, 0, 1));
          H.text(g, lab, x + bw2 / 2, base + 12, { s: 11, c: col });
        });
        const sx = ax + 18 + 3 * (bw2 + 14) + 10, sw2 = ax + aw - 12 - sx;
        if (sw2 > 110) {
          const yy = ay + ah * 0.55, x0 = sx + 6, eq = x0 + sw2 * 0.55, xm = eq + qn * sw2 * 0.28, bs = 26;
          g.fillStyle = '#475569'; g.fillRect(x0 - 6, yy - 30, 6, 60); g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, yy); const nz = 10;
          for (let k = 1; k < nz; k++) g.lineTo(x0 + (xm - bs / 2 - x0) * k / nz, yy + (k % 2 ? -9 : 9)); g.lineTo(xm - bs / 2, yy); g.stroke();
          g.fillStyle = '#a78bfa'; g.fillRect(xm - bs / 2, yy - bs / 2, bs, bs); g.strokeStyle = '#334155'; g.beginPath(); g.moveTo(x0, yy + bs / 2 + 1); g.lineTo(sx + sw2, yy + bs / 2 + 1); g.stroke();
          g.save(); g.setLineDash([3, 3]); g.strokeStyle = '#64748b'; g.beginPath(); g.moveTo(eq, yy - 34); g.lineTo(eq, yy + 22); g.stroke(); g.restore();
          if (Math.abs(inn) > 0.05) H.arrow(g, xm, yy - bs / 2 - 8, xm + inn * 30, yy - bs / 2 - 8, '#38bdf8', 2, 6);
          H.text(g, 'q ↔ x   ·   I ↔ v', sx + sw2 / 2, ay + 32, { s: 12, c: '#c4b5fd', dir: 'ltr' });
          H.text(g, '½q²/C ↔ ½kx²  ·  ½LI² ↔ ½mv²', sx + sw2 / 2, yy + 42, { s: 11, c: '#94a3b8', dir: 'ltr' });
        }
        // scope: q and i history
        const [ox, oy, ow, oh] = Lo.S, tw = 2.5 * T, hs = S.hist, t1 = S.t;
        const idx = u => { const tt = t1 - (1 - u) * tw; let lo = 0, hi = hs.length - 1; if (hi < 0 || tt < hs[0][0]) return null; while (hi - lo > 1) { const m = (lo + hi) >> 1; hs[m][0] < tt ? lo = m : hi = m; } return hs[hi]; };
        scope(g, ox, oy, ow, oh, [
          { f: u => { const p = idx(u); return p ? p[1] / qm : NaN; }, c: '#facc15', lab: 'q (Qmax = ' + si(qm, 'C') + ')', w: 2.2 },
          { f: u => { const p = idx(u); return p ? 0.8 * p[2] / im : NaN; }, c: '#38bdf8', lab: 'I (Imax = ' + si(im, 'A') + ')', w: 2 },
        ], { foot: 'T = ' + si(T, 's') + ' · عرض بطيء', cursor: 1 });
        const f0 = 1 / T; M.f.textContent = si(f0, 'Hz'); M.T.textContent = si(T, 's'); M.q.textContent = si(S.q, 'C'); M.i.textContent = si(S.i, 'A'); M.UE.textContent = si(UE, 'J'); M.UB.textContent = si(UB, 'J');
        const A = Math.hypot(qn, inn);
        api.cap(!S.sw ? `المفتاح مفتوح: المتسعة مشحونة (q = ${si(S.q, 'C')})، والطاقة كلها <b>كهربائية</b> مختزنة في المجال بين صفيحتيها. أغلق المفتاح لتبدأ الاهتزازات.`
          : A < 0.03 ? '<b>خمدت الاهتزازات</b>: تحولت الطاقة كلها إلى حرارة في المقاومة. هذه اهتزازات <b>مضمحلة</b>؛ ولإدامتها يلزم مصدر يعوض الطاقة المفقودة.'
            : Math.abs(qn) / A > 0.95 ? `المتسعة <b>مشحونة بكامل شحنتها</b>: التيار صفر، والطاقة كلها <b>كهربائية</b> (½q²/C) في المجال الكهربائي.`
              : Math.abs(inn) / A > 0.95 ? `الشحنة صفر والتيار <b>أعظم</b>: الطاقة كلها <b>مغناطيسية</b> (½LI²) في المحث، والقوة الدافعة المحتثة في المحث تُديم التيار فيشحن المتسعة بقطبية <b>معاكسة</b>.`
                : S.q * S.i < 0 ? `المتسعة <b>تتفرغ</b> خلال المحث: الطاقة الكهربائية تتحول إلى مغناطيسية، والمحث يعاكس تنامي التيار فيتزايد تدريجياً.${S.R > 0 ? ' المقاومة تبدد جزءاً من الطاقة حرارةً.' : ''}`
                  : `التيار يتناقص فيولد المحث قوة دافعة محتثة <b>تُديمه</b>، فتُشحن المتسعة من جديد: الطاقة المغناطيسية تتحول إلى كهربائية.${S.R > 0 ? ' المقاومة تبدد جزءاً من الطاقة حرارةً.' : ''}`);
        const P = H.plot(G, { x0: Math.max(0, t1 - tw) * 1e3, x1: Math.max(tw, t1) * 1e3, y0: 0, y1: U0 * 1.15 * 1e3, xl: 't (ms)', yl: 'U (mJ)' });
        line(P, hs.map(p => [p[0] * 1e3, p[3] * 1e3]), '#facc15', 2); line(P, hs.map(p => [p[0] * 1e3, p[4] * 1e3]), '#38bdf8', 2); line(P, hs.map(p => [p[0] * 1e3, (p[3] + p[4]) * 1e3]), '#e2e8f0', 1.4, [4, 3]);
      },
    };
  }
  function openPos(pts, u) { // open polyline
    let tot = 0; const L = []; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(l); tot += l; }
    let s = u * tot, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; } const f = L[i] ? s / L[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
  }

  // ====================================================== 6) EM wave from a dipole antenna
  function band(f) { // f in MHz
    return f < 0.3 ? ['LF', 'موجات طويلة'] : f < 3 ? ['MF', 'راديو AM'] : f < 30 ? ['HF', 'موجات قصيرة'] : f < 300 ? ['VHF', 'راديو FM وتلفاز'] : f < 3000 ? ['UHF', 'تلفاز وهاتف نقال'] : ['SHF', 'موجات دقيقة (رادار)'];
  }
  function emwave(api, ui, pre) {
    const S = { f: pre.f ?? 100, th: 0, rx: 'par', hist: [] };
    logSl(ui, 'تردد المذبذب f', 0.5, 5000, S.f, v => v + ' MHz', v => S.f = v);
    ui.select('هوائي الاستقبال', [['par', 'موازٍ لهوائي الإرسال (عمودي)'], ['perp', 'عمودي على هوائي الإرسال (أفقي)']], S.rx, k => S.rx = k);
    const M = ui.meters([['f', 'التردد f'], ['l', 'الطول الموجي λ = c/f'], ['T', 'الزمن الدوري T'], ['c', 'سرعة الموجة'], ['a', 'طول هوائي ثنائي القطب λ/2'], ['b', 'النطاق']]);
    const G = ui.graph();
    ui.note('الشحنات المتذبذبة (المعجَّلة) في الهوائي تولد مجالاً كهربائياً E ومجالاً مغناطيسياً B متغيرين، <b>متعامدين</b> فيما بينهما وعلى اتجاه الانتشار، و<b>بطور واحد</b>، وتنتشر الموجة بسرعة الضوء c = 3×10⁸ m/s مهما كان ترددها. هوائي الاستقبال يلتقط الإشارة عندما يكون <b>موازياً</b> للمجال الكهربائي.');
    return {
      step(dt) { S.th += TAU * FD * dt; },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const lam = CL / (S.f * 1e6), top = 46, yb = bottomY(api, h);
        const x0 = Math.max(60, w * 0.1), x1 = w - 50, span = x1 - x0, ay = top + (yb - top) * 0.5;
        const screenM = niceUp(2.5 * lam), ppm = span / screenM, lpx = lam * ppm; // pixels per metre, wavelength in px
        const amp = Math.min((yb - top) * 0.3, 110), bx = -0.5, by = 0.45; // oblique axis for B (towards viewer)
        // wavefront arcs around antenna
        g.save(); for (let n = 0; n < 12; n++) { const r = ((n + ((S.th / TAU) % 1)) * lpx); if (r > span * 1.1 || r < 4) continue; g.strokeStyle = `rgba(250,204,21,${0.18 * (1 - r / (span * 1.1))})`; g.lineWidth = 1.5; g.beginPath(); g.arc(x0, ay, r, -1.1, 1.1); g.stroke(); } g.restore();
        // axes
        g.strokeStyle = '#64748b'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, ay); g.lineTo(x1 + 20, ay); g.stroke(); H.arrow(g, x1, ay, x1 + 26, ay, '#e2e8f0', 2, 8); H.text(g, 'v = c', x1 + 10, ay + 14, { s: 12, c: '#e2e8f0', dir: 'ltr' });
        // E (vertical, red) and B (oblique, blue)
        const E = x => Math.sin(S.th - TAU * (x / lpx)), kB = Math.min(0.75, 0.09 * lpx / (amp * 0.5));
        const step = Math.max(6, Math.min(14, lpx / 10));
        g.lineWidth = 1.3;
        for (let x = 0; x <= span; x += step) { const e = E(x), X = x0 + x; g.strokeStyle = 'rgba(248,113,113,.75)'; g.beginPath(); g.moveTo(X, ay); g.lineTo(X, ay - amp * e); g.stroke(); g.strokeStyle = 'rgba(56,189,248,.75)'; g.beginPath(); g.moveTo(X, ay); g.lineTo(X + bx * amp * kB * e, ay + by * amp * kB * e); g.stroke(); }
        g.lineWidth = 2.4; g.strokeStyle = '#f87171'; g.beginPath(); for (let x = 0; x <= span; x += 2) { const X = x0 + x, Y = ay - amp * E(x); x ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
        g.strokeStyle = '#38bdf8'; g.beginPath(); for (let x = 0; x <= span; x += 2) { const e = E(x), X = x0 + x + bx * amp * kB * e, Y = ay + by * amp * kB * e; x ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
        // λ marker
        if (lpx < span * 0.9) { const xa = x0 + span * 0.35, yy = ay + amp + 18; H.arrow(g, xa + lpx / 2, yy, xa, yy, '#facc15', 1.4, 6); H.arrow(g, xa + lpx / 2, yy, xa + lpx, yy, '#facc15', 1.4, 6); H.text(g, 'λ = ' + si(lam, 'm'), xa + lpx / 2, yy + 13, { s: 12, c: '#facc15', dir: 'ltr' }); }
        // scale bar
        const sb = screenM / 5; H.text(g, 'مقياس الرسم: ', x0 + span - sb * ppm - 8, yb - 12, { s: 11, c: '#94a3b8', a: 'right' }); g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0 + span - sb * ppm, yb - 12); g.lineTo(x0 + span, yb - 12); g.stroke(); H.text(g, si(sb, 'm'), x0 + span - sb * ppm / 2, yb - 24, { s: 11, c: '#94a3b8', dir: 'ltr' });
        // labels near crest
        H.text(g, 'E', x0 + 14, ay - amp - 10, { s: 15, c: '#f87171', dir: 'ltr' }); H.text(g, 'B', x0 + bx * amp * kB - 10, ay + by * amp * kB + 12, { s: 15, c: '#38bdf8', dir: 'ltr' });
        // transmitting dipole (drawn at the scale, min size for visibility)
        const half = clamp(lam / 4 * ppm, 22, (yb - top) * 0.42), osc = Math.cos(S.th);
        g.fillStyle = '#0b1023'; g.strokeStyle = '#e2e8f0'; g.lineWidth = 5; g.beginPath(); g.moveTo(x0 - 30, ay - 6); g.lineTo(x0 - 30, ay - half); g.moveTo(x0 - 30, ay + 6); g.lineTo(x0 - 30, ay + half); g.stroke();
        elSrc(g, x0 - 52, ay, 11); wire(g, [[x0 - 41, ay], [x0 - 30, ay - 6]]); wire(g, [[x0 - 41, ay + 1], [x0 - 30, ay + 6]]);
        const qs = Math.sin(S.th); // top end charge
        H.text(g, qs > 0 ? '+' : '−', x0 - 16, ay - half + 6, { s: 18, c: qs > 0 ? '#f87171' : '#60a5fa' }); H.text(g, qs > 0 ? '−' : '+', x0 - 16, ay + half - 6, { s: 18, c: qs > 0 ? '#60a5fa' : '#f87171' });
        if (Math.abs(osc) > 0.15) { H.arrow(g, x0 - 22, ay + (osc > 0 ? 18 : -18), x0 - 22, ay + (osc > 0 ? -18 : 18), '#facc15', 2, 7); }
        H.text(g, 'هوائي الإرسال', Math.max(x0 - 30, 46), ay + half + 16, { s: 11, c: '#cbd5e1' });
        // receiving antenna at the far end
        const xr = x1 - 30, er = E(xr - x0), sig = S.rx === 'par' ? er : 0, rl = 36;
        g.strokeStyle = '#a3e635'; g.lineWidth = 4; g.beginPath(); if (S.rx === 'par') { g.moveTo(xr, ay - rl - 8); g.lineTo(xr, ay - 8); } else { g.moveTo(xr - rl * 0.8, ay - 30 + rl * 0.6); g.lineTo(xr + rl * 0.8, ay - 30 - rl * 0.6); } g.stroke();
        g.fillStyle = '#06091a'; H.rr(g, xr - 34, ay - rl - 56, 64, 26, 6); g.fill(); g.strokeStyle = '#a3e635'; g.lineWidth = 1; g.stroke();
        g.fillStyle = '#a3e635'; g.fillRect(xr - 2, ay - rl - 43, 30 * sig, 10); H.text(g, 'الاستقبال', xr - 2, ay - rl - 66, { s: 11, c: '#a3e635' });
        S.hist.push([S.th, er, sig]); if (S.hist.length > 240) S.hist.shift();
        const lt = lam; M.f.textContent = si(S.f * 1e6, 'Hz'); M.l.textContent = si(lt, 'm'); M.T.textContent = si(1 / (S.f * 1e6), 's'); M.c.textContent = '3×10⁸ m/s'; M.a.textContent = si(lt / 2, 'm'); const bd = band(S.f); M.b.textContent = bd[0];
        api.cap(`التردد ${F(si(S.f * 1e6, 'Hz'))} (${bd[1]}) ⇒ ${F('λ = c/f = <b>' + si(lam, 'm') + '</b>')}. كلما <b>زاد التردد قصر الطول الموجي</b> لأن السرعة ثابتة. E (أحمر) و B (أزرق) متعامدان وبطور واحد، والموجة <b>مستعرضة</b>. ` + (S.rx === 'par' ? 'هوائي الاستقبال موازٍ لـ E فتتذبذب إلكتروناته وتظهر إشارة.' : '<b>لا إشارة</b>: هوائي الاستقبال عمودي على E فلا يحرك المجال الكهربائي إلكتروناته على طوله.'));
        const P = H.plot(G, { x0: 0, x1: 240, y0: -1.2, y1: 1.2, xl: 't', yl: 'E · B (عند المستقبل)' });
        const hs = S.hist, off = 240 - hs.length;
        line(P, hs.map((p, i) => [i + off, p[1]]), '#f87171', 2); line(P, hs.map((p, i) => [i + off, p[1] * 0.75]), '#38bdf8', 2, [5, 3]); line(P, hs.map((p, i) => [i + off, p[2] * 0.5]), '#a3e635', 1.5);
      },
    };
  }

  // ====================================================== 7) modulation
  const BES = {};
  function besselJ(n, x) { // Jn(x) = (1/π)∫0^π cos(nτ − x sinτ) dτ  (trapezoid, spectrally accurate for periodic integrand)
    const N = Math.ceil(2 * (Math.abs(x) + Math.abs(n))) + 48; let s = 0;
    for (let k = 0; k <= N; k++) { const t = PI * k / N, wgt = (k === 0 || k === N) ? 0.5 : 1; s += wgt * Math.cos(n * t - x * Math.sin(t)); }
    return s / N;
  }
  function hash(i) { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function mod(api, ui, pre) {
    const S = { type: pre.type === 'FM' ? 'FM' : 'AM', fm: pre.fm ?? 1000, m: clamp(pre.m ?? 0.5, 0, 1), fcA: 1000, fcF: 100, noise: pre.noise ?? 0, t: 0 };
    let sA, sF;
    const vis = () => { if (!sA) return; sA.el.style.display = S.type === 'AM' ? '' : 'none'; sF.el.style.display = S.type === 'FM' ? '' : 'none'; };
    const r = ui.row();
    const bA = ui.button(r, '📻 تضمين السعة AM', '', () => { S.type = 'AM'; sync(); });
    const bF = ui.button(r, '📡 تضمين التردد FM', '', () => { S.type = 'FM'; sync(); });
    const sync = () => { bA.classList.toggle('on', S.type === 'AM'); bF.classList.toggle('on', S.type === 'FM'); vis(); };
    logSl(ui, 'تردد الإشارة الصوتية fm', 100, 3000, S.fm, v => v + ' Hz', v => S.fm = v);
    ui.slider('معامل التضمين m', 0, 1, 0.01, S.m, v => v.toFixed(2), v => S.m = v);
    sA = ui.slider('تردد الموجة الحاملة (AM)', 530, 1600, 10, S.fcA, v => v + ' kHz', v => S.fcA = v);
    sF = ui.slider('تردد الموجة الحاملة (FM)', 88, 108, 0.1, S.fcF, v => v.toFixed(1) + ' MHz', v => S.fcF = v);
    ui.slider('الضوضاء (تشويش)', 0, 1, 0.05, S.noise, v => Math.round(v * 100) + ' %', v => S.noise = v);
    sync();
    const M = ui.meters([['fc', 'تردد الحاملة fc'], ['fm', 'تردد الإشارة fm'], ['d', 'معامل التضمين m / الانحراف Δf'], ['bw', 'عرض النطاق'], ['sb', 'الحزمتان الجانبيتان fc ± fm / دليل FM β', 1]]);
    const G = ui.graph();
    ui.note('<b>AM</b>: تتغير <b>سعة</b> الموجة الحاملة تبعاً للإشارة الصوتية ويبقى ترددها ثابتاً؛ تحتاج نطاقاً ضيقاً (2fm) وتتأثر بالضوضاء. <b>FM</b>: يتغير <b>تردد</b> الحاملة وتبقى سعتها ثابتة؛ تحتاج نطاقاً أعرض لكنها أنقى صوتاً لأن المستقبل يزيل تغيرات السعة. <i>في الرسم خُفّض تردد الحاملة إلى 12 kHz لكي تُرى ذبذباتها.</i>');
    const FCV = 12000; let bCache = '', bLines = [];
    return {
      step(dt) { S.t += dt * 1e-3; }, // slow motion: 1 ms of signal per second
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const top = 46, yb = bottomY(api, h), win = 5e-3 * clamp(w / 900, 0.45, 1), t1 = S.t, n = S.noise;
        const tr = 4, gap = 6, th = (yb - top - gap * (tr - 1)) / tr, x = 8, ww = w - 16;
        const tt = u => t1 - (1 - u) * win, au = t => Math.sin(TAU * S.fm * t);
        const kdev = 0.6 * S.m; // visual frequency deviation fraction
        const ph = t => TAU * FCV * t - (kdev * FCV / S.fm) * Math.cos(TAU * S.fm * t);
        const spike = t => { const b = Math.floor(t / 4e-5), hs = hash(b); if (hs > 0.16) return 0; const c = (b + 0.5) * 4e-5, d = (t - c) / 1e-5; return (hash(b + 7) * 2 - 1) * Math.exp(-d * d) * 1.6; };
        const s = t => S.type === 'AM' ? (1 + S.m * au(t)) * Math.sin(TAU * FCV * t) / 2 : Math.sin(ph(t)) * 0.9;
        const rx = t => s(t) + n * spike(t) * 0.6;
        const demod = t => S.type === 'AM' ? S.m * au(t) + n * Math.abs(spike(t)) * 1.2 : S.m * au(t);
        const lab = (k, txt, col) => { g.font = '700 12px Cairo,system-ui,sans-serif'; const tw = g.measureText(txt).width; g.fillStyle = 'rgba(6,10,28,.8)'; g.fillRect(x + ww - 14 - tw, top + k * (th + gap) + 4, tw + 8, 18); H.text(g, txt, x + ww - 10, top + k * (th + gap) + 13, { s: 12, c: col, a: 'right' }); };
        const Y = k => [x, top + k * (th + gap), ww, th];
        scope(g, ...Y(0), [{ f: u => 0.9 * au(tt(u)), c: '#4ade80', lab: 'fm = ' + S.fm + ' Hz' }], {}); lab(0, '① الإشارة الصوتية (من المايكروفون)', '#4ade80');
        scope(g, ...Y(1), [{ f: u => 0.9 * Math.sin(TAU * FCV * tt(u)), c: '#60a5fa', w: 1.3 }], {}); lab(1, '② الموجة الحاملة (من المذبذب)', '#60a5fa');
        const env = S.type === 'AM' ? [{ f: u => (1 + S.m * au(tt(u))) / 2, c: '#f472b6', w: 1.2, dash: [5, 4] }, { f: u => -(1 + S.m * au(tt(u))) / 2, c: '#f472b6', w: 1.2, dash: [5, 4] }] : [];
        scope(g, ...Y(2), [{ f: u => 1.8 * rx(tt(u)) * (S.type === 'AM' ? 1 : 0.55), c: '#facc15', w: 1.3 }].concat(env.map(e => ({ f: u => 1.8 * e.f(u), c: e.c, w: e.w, dash: e.dash }))), {}); lab(2, S.type === 'AM' ? '③ الموجة المضمَّنة سعوياً AM (المتقطع: الغلاف)' : '③ الموجة المضمَّنة ترددياً FM', '#facc15');
        scope(g, ...Y(3), [{ f: u => 0.9 * demod(tt(u)), c: '#f472b6' }], { foot: 'زمن الشاشة ' + si(win, 's') + ' · عرض بطيء' }); lab(3, '④ الصوت المستخلص في المستقبل', '#f472b6');
        const fc = S.type === 'AM' ? S.fcA * 1e3 : S.fcF * 1e6, df = S.m * 75e3, beta = df / S.fm;
        M.fc.textContent = si(fc, 'Hz'); M.fm.textContent = si(S.fm, 'Hz');
        M.d.textContent = S.type === 'AM' ? 'm = ' + S.m.toFixed(2) : si(df, 'Hz');
        M.bw.textContent = S.type === 'AM' ? si(2 * S.fm, 'Hz') : si(2 * (df + S.fm), 'Hz');
        M.sb.textContent = S.type === 'AM' ? si(fc - S.fm, 'Hz', 4) + '  |  ' + si(fc + S.fm, 'Hz', 4) : 'β = Δf/fm = ' + beta.toPrecision(3);
        api.cap(S.type === 'AM'
          ? (S.m < 0.02 ? 'معامل التضمين صفر: تُبث الموجة الحاملة وحدها بسعة ثابتة فلا تحمل أي صوت.' : `<b>تضمين السعة</b>: سعة الحاملة تزداد وتقل مع الإشارة الصوتية (الغلاف يطابق شكل الصوت) وترددها ثابت ${F(si(fc, 'Hz'))}. الطيف: الحاملة وحزمتان جانبيتان عند ${F('fc ± fm')}، فعرض النطاق ${F('= 2fm = ' + si(2 * S.fm, 'Hz'))}.`) + (n > 0.05 ? ' <b>الضوضاء</b> تغير السعة فتظهر طقطقة في الصوت المستخلص.' : '')
          : (S.m < 0.02 ? 'معامل التضمين صفر: تردد الحاملة ثابت فلا تحمل صوتاً.' : `<b>تضمين التردد</b>: تتقارب الذبذبات حيث تكون الإشارة موجبة (تردد أعلى) وتتباعد حيث تكون سالبة، والسعة <b>ثابتة</b>. ${F('Δf = ' + si(df, 'Hz'))} وعرض النطاق ${F('≈ 2(Δf + fm) = ' + si(2 * (df + S.fm), 'Hz'))}.`) + (n > 0.05 ? ' الضوضاء تغير السعة فقط، والمستقبل <b>يقطعها</b> (المحدِّد) فيبقى الصوت نقياً.' : ''));
        // spectrum
        if (S.type === 'AM') {
          const span = 3 * S.fm / 1e3; const P = H.plot(G, { x0: -span, x1: span, y0: 0, y1: 1.15, xl: 'f − fc (kHz)', yl: 'السعة', xt: [-S.fm / 1e3, 0, S.fm / 1e3] });
          [[0, 1, '#60a5fa'], [-S.fm / 1e3, S.m / 2, '#facc15'], [S.fm / 1e3, S.m / 2, '#facc15']].forEach(([f, a, c]) => line(P, [[f, 0], [f, a]], c, 4));
        } else {
          const key = beta.toPrecision(4); if (key !== bCache) { bCache = key; const Nn = Math.min(400, Math.ceil(beta + 4 + 3 * Math.sqrt(beta))); bLines = []; for (let k = -Nn; k <= Nn; k++) bLines.push([k, Math.abs(besselJ(Math.abs(k), beta))]); }
          const span = (df + 2 * S.fm) / 1e3 * 1.2; let am = 0; bLines.forEach(b => am = Math.max(am, b[1])); const P = H.plot(G, { x0: -span, x1: span, y0: 0, y1: am * 1.25, xl: 'f − fc (kHz)', yl: '|Jn(β)|', xt: [-Math.round(df / 1e3), 0, Math.round(df / 1e3)] });
          const lw = clamp(200 / bLines.length, 1, 4);
          bLines.forEach(([k, a]) => { const f = k * S.fm / 1e3; if (Math.abs(f) <= span) line(P, [[f, 0], [f, a]], k === 0 ? '#60a5fa' : '#facc15', lw); });
        }
      },
    };
  }
})();
// Chapter 6 (modern physics) simulators. Every picture is computed from the real formulas (SI units, book constants
// h = 6.63e-34 J·s, c = 3e8 m/s, e = 1.6e-19 C):
//  blackbody : Planck M(λ,T) = 2πhc²/λ⁵ /(e^{hc/λkT} − 1), Wien λm·T = 2.898e-3 m·K, Stefan I = σT⁴, Rayleigh–Jeans 2πckT/λ⁴.
//              Photons leaving the cavity are drawn from the Planck photon-number spectrum, at a rate ∝ T⁴.
//  debroglie : λ = h/(mv) with KE = eV (electron, proton) or a 0.221 kg ball; particles arrive one by one at random positions
//              drawn from the wave intensity |ψ|² of a double slit / thin crystal film -> fringes build up dot by dot.
//  uncert    : single slit of width Δx; transverse momentum spread to the first minimum Δp = p·sinθ1 = h/Δx  (Δx·Δp ≥ h/4π).
//  rel       : γ = 1/√(1−v²/c²); light clock (t = γt0), length contraction L = L0/γ, relativistic mass m = γm0.
//  emc2      : E = mc² for matter + antimatter annihilation, compared with everyday energies on a log scale.
(function () {
  const H = PHYS.H;
  const h = 6.63e-34, c = 3e8, qe = 1.6e-19, me = 9.11e-31, mp = 1.67e-27, kB = 1.38e-23, SIG = 5.67e-8, WIEN = 2.898e-3;
  const MBALL = 0.221;
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function sci(x, d = 2) {
    if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    let ex = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, ex);
    if (Math.abs(+m.toFixed(d)) >= 10) { m /= 10; ex++; }
    if (ex >= -2 && ex <= 3) return String(+x.toPrecision(d + 1));
    return m.toFixed(d) + '×10' + String(ex).split('').map(ch => SUP[ch]).join('');
  }
  const capH = api => { const e = api.view.querySelector('.ph-cap'); return e && e.style.display !== 'none' ? e.offsetHeight + 16 : 10; };
  // isolate Latin formulas inside Arabic HTML so numbers like 1.6×10⁻¹⁹ keep their order
  const bidi = html => html.replace(/<b>([^<]*)<\/b>/g, (m0, t) => /[\u0600-\u06FF]/.test(t) ? m0 : '<b dir="ltr" style="unicode-bidi:isolate">' + t + '</b>');
  const shortCap = html => { const m = /[.:]\s(?=[^\d])/.exec(html); return m && m.index > 60 ? html.slice(0, m.index) + '.' : html; };
  const capB = (api, html) => api.cap(bidi(api.view.clientWidth < 700 ? shortCap(html) : html)), noteB = (ui, html) => ui.note(bidi(html));
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : (typeof v === 'string' && v !== '' && isFinite(+v) ? +v : d));

  // axes drawn inside the main canvas
  function axes(g, R, o) {
    const L = o.L || 50, Rm = 12, T = 22, B = 30, X0 = R.x + L, Y0 = R.y + T, W = R.w - L - Rm, Hh = R.h - T - B;
    const X = v => X0 + (v - o.x0) / (o.x1 - o.x0) * W, Y = v => Y0 + Hh - (v - o.y0) / (o.y1 - o.y0) * Hh;
    g.save(); g.fillStyle = 'rgba(6,9,26,.78)'; H.rr(g, R.x, R.y, R.w, R.h, 10); g.fill(); g.strokeStyle = '#23306a'; g.lineWidth = 1; g.stroke();
    g.strokeStyle = '#1f2850'; g.beginPath(); for (let i = 1; i <= 4; i++) { const yy = Y0 + Hh * i / 4; g.moveTo(X0, yy); g.lineTo(X0 + W, yy); } g.stroke();
    g.strokeStyle = '#8b97c9'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0, Y0 + Hh); g.lineTo(X0 + W, Y0 + Hh); g.stroke();
    (o.xt || []).forEach(v => H.text(g, (o.fx || String)(v), X(v), Y0 + Hh + 11, { s: 11, c: '#8f9bcc', dir: 'ltr' }));
    (o.yt || []).forEach(v => H.text(g, (o.fy || String)(v), X0 - 4, Y(v), { s: 11, c: '#8f9bcc', a: 'right', dir: 'ltr' }));
    H.text(g, o.xl, X0 + W, Y0 + Hh + 24, { s: 11, c: '#aab6e8', a: 'right', dir: 'ltr' });
    H.text(g, o.yl, X0 + 4, R.y + 11, { s: 11, c: '#aab6e8', a: 'left', dir: 'ltr' });
    g.restore();
    return { X, Y, X0, Y0, W, H: Hh, clip() { g.save(); g.beginPath(); g.rect(X0, Y0 - 2, W, Hh + 2); g.clip(); } };
  }
  function line(g, pts, col, lw = 2, dash) { g.save(); g.strokeStyle = col; g.lineWidth = lw; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.restore(); }
  function cdf(I) { const a = new Float64Array(I.length); let s = 0; for (let i = 0; i < I.length; i++) { s += I[i]; a[i] = s; } for (let i = 0; i < I.length; i++) a[i] = s > 0 ? a[i] / s : (i + 1) / I.length; return a; }
  function pick(a) { const r = Math.random(); let lo = 0, hi = a.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < r) lo = m + 1; else hi = m; } return lo + Math.random(); }
  function sinc2(u) { if (Math.abs(u) < 1e-9) return 1; const s = Math.sin(u) / u; return s * s; }
  function bbRGB(T) { // approximate colour of a black body (Helland fit)
    const t = T / 100; let r, gg, b;
    r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
    gg = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
    return [clamp(r, 0, 255) | 0, clamp(gg, 0, 255) | 0, clamp(b, 0, 255) | 0];
  }
  // log-slider helper (slider position = log10 value)
  function logSlider(ui, label, lo, hi, val, unitFmt, on) {
    let exact = val;
    const near = x => exact != null && Math.abs(Math.pow(10, x) / exact - 1) < 0.012;
    const sl = ui.slider(label, Math.log10(lo), Math.log10(hi), 0.01, Math.log10(val), x => unitFmt(near(x) ? exact : Math.pow(10, x)),
      x => { let v = Math.pow(10, x); if (near(x)) v = exact; else exact = null; on(v); });
    sl.setV = v => { exact = v; sl.set(Math.log10(v)); };
    return sl;
  }
  const fmtV = v => (v >= 100 ? Math.round(v) : +v.toPrecision(3)) + ' V';

  // ============================== 1. BLACK BODY ==============================
  function blackbody(api, ui, pre) {
    const S = { T: clamp(num(pre.T, 5800), 1000, 12000), rj: !!pre.rj };
    const pins = [];
    const M = (lam, T) => { const a = h * c / (lam * kB * T); if (a > 600) return 0; return 2 * Math.PI * h * c * c / Math.pow(lam, 5) / Math.expm1(a) * 1e-9; }; // W/m² per nm
    const RJ = (lam, T) => 2 * Math.PI * c * kB * T / Math.pow(lam, 4) * 1e-9;
    const peak = T => M(WIEN / T, T);
    function bands(T) { // power fractions UV / visible / IR by numerical integration
      let u = 0, v = 0, ir = 0; const n = 900;
      for (let i = 0; i < n; i++) { const l1 = Math.pow(10, 1 + 4 * i / n), l2 = Math.pow(10, 1 + 4 * (i + 1) / n), lm = Math.sqrt(l1 * l2); const p = M(lm * 1e-9, T) * (l2 - l1); if (lm < 400) u += p; else if (lm <= 700) v += p; else ir += p; }
      const s = u + v + ir || 1; return [u / s, v / s, ir / s];
    }
    // photon-number spectrum for sampling the emitted photons
    let photCDF = null, photT = -1; const LAMS = []; for (let i = 0; i < 300; i++) LAMS.push(Math.pow(10, 1.7 + 2.6 * (i + .5) / 300)); // 50 nm .. 20 µm
    function prepPhot() { if (photT === S.T) return; photT = S.T; photCDF = cdf(LAMS.map((l, i) => M(l * 1e-9, S.T) * l * (i ? l - LAMS[i - 1] : l * 0.02))); }
    const phot = []; let acc = 0, Fr = bands(S.T), lastT = S.T;

    const sT = ui.slider('درجة الحرارة المطلقة T', 1000, 12000, 50, S.T, v => v + ' K', v => { S.T = v; });
    const r1 = ui.row();
    ui.button(r1, '💡 مصباح تنگستن 3000K', '', () => sT.set(3000));
    ui.button(r1, '☀️ الشمس 5800K', 'gold', () => sT.set(5800));
    const r2 = ui.row();
    ui.button(r2, '🔵 نجم أزرق 10000K', '', () => sT.set(10000));
    const bRJ = ui.button(r2, '', '', () => { S.rj = !S.rj; syncRJ(); });
    const syncRJ = () => { bRJ.textContent = S.rj ? '✔ منحنى رايلي–جينز' : '📉 أظهر التنبؤ الكلاسيكي'; bRJ.className = 'ph-btn ' + (S.rj ? 'warn' : ''); };
    syncRJ();
    const r3 = ui.row();
    ui.button(r3, '📌 ثبّت المنحنى', '', () => { if (!pins.some(p => p === S.T)) pins.push(S.T); if (pins.length > 5) pins.shift(); });
    ui.button(r3, '🧹 امسح', '', () => { pins.length = 0; });
    const Mt = ui.meters([['T', 'T (K)'], ['L', 'λm (nm)'], ['I', 'I = σT⁴ (W/m²)', 1], ['E', 'طاقة فوتون الذروة (eV)'], ['R', 'I / I(1000K)'], ['B', 'فوق البنفسجي | المرئي | تحت الأحمر', 1]]);
    const G = ui.graph();
    noteB(ui, '<b>وزاري:</b> عند ارتفاع درجة الحرارة المطلقة تنزاح ذروة التوزيع نحو الطول الموجي <b>الأقصر</b> (قانون فين <b>λm T = 2.898×10⁻³ m·K</b>)، وتزداد الشدة مع <b>الأس الرابع</b> لـ T (ستيفان–بولتزمان <b>I = σT⁴</b>). فشلت النظرية الكلاسيكية (رايلي–جينز) عند الأطوال القصيرة — <b>الكارثة فوق البنفسجية</b> — فافترض بلانك أن الطاقة مكمّاة <b>E = nhf</b>.');

    function caption() {
      const lm = WIEN / S.T * 1e9; const reg = lm < 400 ? 'فوق البنفسجية' : lm <= 700 ? 'المرئية' : 'تحت الحمراء';
      let s = `عند <b>T = ${S.T} K</b> تقع الذروة عند <b>λm = ${lm.toFixed(0)} nm</b> (في المنطقة ${reg})، والشدة الكلية <b>I = σT⁴ = ${sci(SIG * Math.pow(S.T, 4))} W/m²</b>.`;
      if (S.rj) s += ' المنحنى الأحمر المتقطع هو تنبؤ رايلي–جينز: يتفق مع بلانك عند الأطوال الطويلة فقط ويتجه إلى <b>ما لا نهاية</b> عند الأطوال القصيرة (الكارثة فوق البنفسجية).';
      else s += ` ارفع T: تنزاح الذروة نحو اليسار (λ أقصر) ويزداد لون الفتحة بياضاً ثم زرقة، وعدد الفوتونات المنبعثة يزداد بسرعة.`;
      return s;
    }
    return {
      step(dt) {
        prepPhot(); if (lastT !== S.T) { Fr = bands(S.T); lastT = S.T; }
        acc += dt * Math.min(70, 2.5 * Math.pow(S.T / 3000, 4));
        while (acc > 1) { acc--; const l = LAMS[Math.min(LAMS.length - 1, Math.floor(pick(photCDF)))]; phot.push({ t: 0, a: (Math.random() - .5) * 1.1, l }); }
        for (let i = phot.length - 1; i >= 0; i--) { phot[i].t += dt; if (phot[i].t > 1.6) phot.splice(i, 1); }
      },
      draw(g, w, hh) {
        g.clearRect(0, 0, w, hh); const ch = capH(api), wide = w > 700;
        const avH = hh - ch;
        // cavity box region
        const A = wide ? { x: 10, y: 40, w: w * 0.3, h: avH - 50 } : { x: 10, y: 30, w: w - 20, h: Math.min(170, avH * 0.36) };
        const P = wide ? { x: w * 0.3 + 24, y: 52, w: w * 0.7 - 34, h: avH - 60 } : { x: 6, y: A.y + A.h + 8, w: w - 12, h: avH - A.y - A.h - 14 };
        // --- cavity ---
        const cr = Math.min(A.w * (wide ? 0.32 : 0.2), A.h * 0.36), cx = A.x + (wide ? A.w * 0.42 : A.w * 0.22), cy = A.y + A.h * (wide ? 0.38 : 0.5);
        const rgb = bbRGB(S.T), vis = Fr[1] * SIG * Math.pow(S.T, 4), glow = clamp(Math.pow(vis / 1.5e7, 0.28), 0.06, 1);
        g.save(); g.beginPath(); g.arc(cx, cy, cr + 14, 0, 7); g.fillStyle = '#3a3f55'; g.fill();
        const gr = g.createRadialGradient(cx, cy, 2, cx, cy, cr); gr.addColorStop(0, `rgba(${rgb},${glow})`); gr.addColorStop(1, `rgba(${rgb.map(v => v * .6 | 0)},${glow * .8})`);
        g.beginPath(); g.arc(cx, cy, cr, 0, 7); g.fillStyle = '#100a08'; g.fill(); g.fillStyle = gr; g.fill();
        // hole at right
        const hx = cx + cr + 7, hy = cy; g.fillStyle = `rgb(${rgb.map(v => v * glow | 0)})`; g.shadowColor = `rgb(${rgb})`; g.shadowBlur = 25 * glow; g.fillRect(hx - 8, hy - 6, 16, 12); g.restore();
        // a ray bouncing inside (absorbed: ideal absorber)
        g.save(); g.setLineDash([3, 4]); g.strokeStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(hx, hy); g.lineTo(cx - cr * .7, cy - cr * .7); g.lineTo(cx - cr * .2, cy + cr * .95); g.lineTo(cx + cr * .5, cy - cr * .85); g.stroke(); g.restore();
        if (wide) H.text(g, 'جسم أسود: فتحة ضيقة في جسم أجوف', cx, cy + cr + 30, { s: 12, c: '#cbd5ff' });
        H.text(g, `T = ${S.T} K`, cx, cy, { s: 16, c: glow > .5 ? '#111' : '#fde68a', dir: 'ltr' });
        // photons
        const span = wide ? A.x + A.w - hx + 10 : Math.min(w * 0.5, 230);
        for (const p of phot) {
          const d = p.t / 1.6 * span, x = hx + 6 + d * Math.cos(p.a), y = hy + d * Math.sin(p.a), col = H.wlColor(p.l);
          g.save(); g.translate(x, y); g.rotate(p.a); g.strokeStyle = col; g.lineWidth = 2; g.globalAlpha = 1 - p.t / 1.7; g.beginPath();
          const k = 2 * Math.PI / clamp(p.l / 60, 3, 40);
          for (let i = -12; i <= 12; i++) { const yy = 4 * Math.exp(-i * i / 60) * Math.sin(k * i); i === -12 ? g.moveTo(i, yy) : g.lineTo(i, yy); } g.stroke(); g.restore();
        }
        if (wide) {
          // band bar
          const by = cy + cr + 60, bw = A.w - 20; let x = A.x + 10;
          [['UV', Fr[0], '#a78bfa'], ['مرئي', Fr[1], '#facc15'], ['IR', Fr[2], '#b91c1c']].forEach(([n, f, col]) => { g.fillStyle = col; g.fillRect(x, by, bw * f, 16); x += bw * f; });
          H.text(g, 'توزيع القدرة المنبعثة على المناطق', A.x + A.w / 2, by - 12, { s: 12, c: '#aab6e8' });
          [['فوق البنفسجي', Fr[0], A.x + 10, 'left', '#c4b5fd'], ['مرئي', Fr[1], A.x + A.w / 2, 'center', '#facc15'], ['تحت الأحمر', Fr[2], A.x + A.w - 10, 'right', '#f87171']].forEach(([n, f, xx, al, cl]) => { H.text(g, n, xx, by + 30, { s: 12, c: cl, a: al }); H.text(g, (f * 100).toFixed(1) + '%', xx, by + 47, { s: 12, c: '#e8ecff', a: al, dir: 'ltr' }); });
        } else {
          [['فوق البنفسجي', Fr[0]], ['مرئي', Fr[1]], ['تحت الأحمر', Fr[2]]].forEach(([n, f], i) => { H.text(g, n, w * 0.62 + 60, A.y + A.h - 52 + i * 18, { s: 12, c: '#e8ecff', a: 'right' }); H.text(g, (f * 100).toFixed(1) + '%', w * 0.62 + 70, A.y + A.h - 52 + i * 18, { s: 12, c: '#facc15', a: 'left', dir: 'ltr' }); });
        }
        // --- Planck plot ---
        const LMAX = 4000, temps = [...pins.filter(t => t !== S.T), S.T];
        const ymax = Math.max(...temps.map(peak)) * 1.12;
        const A2 = axes(g, P, { x0: 0, x1: LMAX, y0: 0, y1: ymax, xl: 'λ (nm)', yl: 'Mλ (W/m²·nm)', xt: [500, 1000, 1500, 2000, 2500, 3000, 3500], fx: v => v, yt: [ymax / 4, ymax / 2, ymax * 3 / 4], fy: v => sci(v, 1), L: wide ? 64 : 56 });
        // visible band
        g.save(); const gx = g.createLinearGradient(A2.X(380), 0, A2.X(750), 0);
        for (let l = 380; l <= 750; l += 20) gx.addColorStop((l - 380) / 370, H.wlColor(l));
        g.globalAlpha = .22; g.fillStyle = gx; g.fillRect(A2.X(380), A2.Y0, A2.X(750) - A2.X(380), A2.H); g.restore();
        H.text(g, 'مرئي', A2.X(565), A2.Y0 + 10, { s: 11, c: '#e8ecff' });
        A2.clip();
        const curve = T => { const pts = []; for (let l = 20; l <= LMAX; l += 10) pts.push([A2.X(l), A2.Y(M(l * 1e-9, T))]); return pts; };
        pins.filter(t => t !== S.T).forEach(t => { const col = `rgb(${bbRGB(t)})`; line(g, curve(t), col, 1.6, [6, 4]); });
        if (S.rj) { const pts = []; for (let l = 60; l <= LMAX; l += 10) pts.push([A2.X(l), Math.max(A2.Y0 - 50, A2.Y(RJ(l * 1e-9, S.T)))]); line(g, pts, '#f87171', 2.4, [8, 5]); }
        const col = `rgb(${bbRGB(S.T)})`; line(g, curve(S.T), col, 3);
        g.restore();
        pins.filter(t => t !== S.T).forEach(t => { const lm = WIEN / t * 1e9; if (lm < LMAX && peak(t) < ymax) H.text(g, t + 'K', A2.X(lm) + 4, A2.Y(peak(t)) - 9, { s: 11, c: `rgb(${bbRGB(t)})`, dir: 'ltr', a: 'left' }); });
        // Wien marker
        const lm = WIEN / S.T * 1e9, py = A2.Y(peak(S.T));
        line(g, [[A2.X(lm), py], [A2.X(lm), A2.Y0 + A2.H]], '#fde68a', 1.4, [4, 4]);
        g.fillStyle = '#fde68a'; g.beginPath(); g.arc(A2.X(lm), py, 5, 0, 7); g.fill();
        H.text(g, `λm = ${lm.toFixed(0)} nm`, A2.X(lm) + 8, py - 12, { s: 13, c: '#fde68a', dir: 'ltr', a: 'left' });
        if (S.rj) { const lx = Math.pow(2 * Math.PI * c * kB * S.T * 1e-9 / ymax, 0.25) * 1e9; H.text(g, 'رايلي–جينز ← ∞', A2.X(lx) + 8, A2.Y0 + 14, { s: 12, c: '#fca5a5', a: 'left' }); }
        if (wide) H.text(g, 'منحنى بلانك (التوزيع الموجي لإشعاع الجسم الأسود)', P.x + P.w / 2, P.y - 12, { s: 13, c: '#cbd5ff' });
        // meters
        const I = SIG * Math.pow(S.T, 4);
        Mt.T.textContent = S.T; Mt.L.textContent = lm.toFixed(0); Mt.I.textContent = sci(I, 3); Mt.E.textContent = (h * c / (lm * 1e-9) / qe).toFixed(2);
        Mt.R.textContent = sci(Math.pow(S.T / 1000, 4), 3); Mt.B.textContent = `${(Fr[2] * 100).toFixed(1)}% | ${(Fr[1] * 100).toFixed(1)}% | ${(Fr[0] * 100).toFixed(1)}%`;
        capB(api, caption());
        // panel graph: Stefan–Boltzmann
        const Q = H.plot(G, { x0: 0, x1: 12000, y0: 0, y1: SIG * Math.pow(12000, 4) * 1.05, xl: 'T (K)', yl: 'I = σT⁴', xt: [3000, 6000, 9000] });
        const pts = []; for (let T = 0; T <= 12000; T += 100) pts.push([Q.X(T), Q.Y(SIG * Math.pow(T, 4))]); line(Q.g, pts, '#facc15', 2.4);
        Q.g.fillStyle = '#fff'; Q.g.beginPath(); Q.g.arc(Q.X(S.T), Q.Y(I), 5, 0, 7); Q.g.fill();
        H.text(Q.g, 'I ∝ T⁴', Q.X(4000), Q.Y(SIG * Math.pow(9000, 4)), { s: 12, c: '#facc15', dir: 'ltr' });
      },
    };
  }

  // ======================= shared: arc-screen pattern experiment =======================
  // I(θ) for θ in [-TM, TM] in NB bins, averaged over sub-samples (fast fringes average out like a real detector)
  function buildPattern(fn, TM, NB, blurDeg) {
    const I = new Float64Array(NB), SUB = 12;
    for (let i = 0; i < NB; i++) { let s = 0; for (let k = 0; k < SUB; k++) { const th = -TM + (i + (k + .5) / SUB) / NB * 2 * TM; s += fn(th); } I[i] = s / SUB; }
    if (blurDeg > 0) { // detector / beam resolution
      const sg = blurDeg * Math.PI / 180 / (2 * TM / NB), R = Math.ceil(sg * 3), out = new Float64Array(NB);
      if (sg > 0.3) { for (let i = 0; i < NB; i++) { let s = 0, ws = 0; for (let j = -R; j <= R; j++) { const k = i + j; if (k < 0 || k >= NB) continue; const wgt = Math.exp(-j * j / (2 * sg * sg)); s += I[k] * wgt; ws += wgt; } out[i] = s / ws; } return out; }
    }
    return I;
  }
  function screenGeo(w, hh, ch, TM, wide) {
    const top = 46, bot = hh - ch, avH = bot - top;
    const sx = wide ? w * 0.36 : w * 0.3, sy = top + avH / 2;
    const R = Math.max(60, Math.min((avH / 2 - 8) / Math.max(0.5, Math.sin(TM)), w - sx - (wide ? 90 : 50)));
    return { sx, sy, R, top, bot, gun: wide ? Math.max(30, sx - 330) : 22 };
  }
  function drawArc(g, G, TM, I, hist, dots, profCol) {
    const { sx, sy, R } = G;
    g.save(); g.strokeStyle = '#6b7bb8'; g.lineWidth = 14; g.globalAlpha = .25; g.beginPath(); g.arc(sx, sy, R + 7, -TM, TM); g.stroke(); g.restore();
    g.save(); g.strokeStyle = '#8b97c9'; g.lineWidth = 1.5; g.beginPath(); g.arc(sx, sy, R, -TM, TM); g.stroke(); g.beginPath(); g.arc(sx, sy, R + 14, -TM, TM); g.stroke(); g.restore();
    g.fillStyle = '#7dd3fc';
    for (const d of dots) { const r = R + 1 + d.r * 12; g.fillRect(sx + r * Math.cos(d.th) - 1, sy + r * Math.sin(d.th) - 1, 2.2, 2.2); }
    // theory profile outside the arc
    let mx = 0; for (const v of I) mx = Math.max(mx, v); const NB = I.length;
    if (mx > 0) { const pts = []; for (let i = 0; i < NB; i++) { const th = -TM + (i + .5) / NB * 2 * TM, r = R + 20 + 42 * I[i] / mx; pts.push([sx + r * Math.cos(th), sy + r * Math.sin(th)]); } line(g, pts, profCol || '#facc15', 1.8); }
    // histogram of hits (bars outside)
    let hm = 0; for (const v of hist) hm = Math.max(hm, v);
    if (hm > 0) { g.save(); g.strokeStyle = 'rgba(125,211,252,.55)'; g.lineWidth = 2; g.beginPath(); const HB = hist.length; for (let i = 0; i < HB; i++) { if (!hist[i]) continue; const th = -TM + (i + .5) / HB * 2 * TM, r2 = R + 20 + 42 * hist[i] / hm; g.moveTo(sx + (R + 20) * Math.cos(th), sy + (R + 20) * Math.sin(th)); g.lineTo(sx + r2 * Math.cos(th), sy + r2 * Math.sin(th)); } g.stroke(); g.restore(); }
  }

  // ============================== 2. DE BROGLIE ==============================
  function debroglie(api, ui, pre) {
    const PART = { e: ['إلكترون', me], p: ['بروتون', mp], ball: ['كرة (0.221 kg)', MBALL] };
    const S = { part: PART[pre.particle] ? pre.particle : 'e', V: clamp(num(pre.V, 100), 1, 10000), v: clamp(num(pre.v, 3), 0.5, 30), tgt: pre.target === 'crystal' ? 'crystal' : 'double', rate: 40 };
    if (pre.v != null && S.part !== 'ball' && pre.V == null) { const vv = num(pre.v, 0); if (vv > 0) S.V = clamp(0.5 * PART[S.part][1] * vv * vv / qe, 1, 10000); }
    const TGT = { double: { d: 0.5e-9, a: 0.15e-9, TM: 60 * Math.PI / 180, name: 'شقان (d = 0.5 nm)' }, crystal: { d: 0.215e-9, a: 0.05e-9, N: 8, TM: 75 * Math.PI / 180, name: 'غشاء بلوري (d = 0.215 nm)' } };
    const NB = 400, HB = 120;
    let I = null, C = null, key = '', dots = [], hist = new Float64Array(HB), fl = [], acc = 0, nHit = 0;
    const phys = () => {
      const m = PART[S.part][1];
      if (S.part === 'ball') { const p = m * S.v; return { m, v: S.v, p, KE: 0.5 * m * S.v * S.v, lam: h / p }; }
      const KE = qe * S.V, v = Math.sqrt(2 * KE / m), p = m * v; return { m, v, p, KE, lam: h / p };
    };
    function rebuild() {
      const k = S.part + S.V + S.v + S.tgt; if (k === key) return; key = k;
      const T = TGT[S.tgt], P = phys(), lam = P.lam;
      let fn;
      if (S.part === 'ball') { const t0 = 3 * Math.PI / 180, s = 0.8 * Math.PI / 180; fn = th => Math.exp(-((th - t0) ** 2) / (2 * s * s)) + Math.exp(-((th + t0) ** 2) / (2 * s * s)); }
      else if (S.tgt === 'double') fn = th => { const st = Math.sin(th); return Math.cos(Math.PI * T.d * st / lam) ** 2 * sinc2(Math.PI * T.a * st / lam); };
      else fn = th => { const st = Math.sin(th), ph = Math.PI * T.d * st / lam, sn = Math.sin(ph); const gr = Math.abs(sn) < 1e-9 ? 1 : (Math.sin(T.N * ph) / (T.N * sn)) ** 2; return gr * sinc2(Math.PI * T.a * st / lam); };
      I = buildPattern(fn, T.TM, NB, S.part === 'ball' ? 0 : 0.35); C = cdf(I);
      dots = []; hist = new Float64Array(HB); fl = []; nHit = 0;
    }
    let sV = null, sv = null;
    const syncCtl = () => { if (!sV || !sv) return; sV.el.style.display = S.part === 'ball' ? 'none' : ''; sv.el.style.display = S.part === 'ball' ? '' : 'none'; };
    ui.select('الجسيم', [['e', 'إلكترون'], ['p', 'بروتون'], ['ball', 'كرة كتلتها 0.221 kg']], S.part, k => { S.part = k; syncCtl(); });
    sV = logSlider(ui, 'فرق جهد التعجيل ΔV', 1, 10000, S.V, fmtV, v => { S.V = v; });
    sv = ui.slider('انطلاق الكرة v', 0.5, 30, 0.5, S.v, v => v + ' m/s', v => { S.v = v; });
    ui.select('الهدف', [['double', 'شقان متقاربان (d = 0.5 nm)'], ['crystal', 'غشاء بلوري رقيق (d = 0.215 nm)']], S.tgt, k => { S.tgt = k; });
    ui.slider('معدل إطلاق الجسيمات', 1, 200, 1, S.rate, v => v + ' /s', v => { S.rate = v; });
    const rr = ui.row();
    ui.button(rr, '⏩ أطلق 2000 جسيم', 'go', () => { for (let i = 0; i < 2000; i++) hit(); });
    ui.button(rr, '🧹 امسح الشاشة', '', () => { key = ''; });
    syncCtl();
    const Mt = ui.meters([['m', 'الكتلة m (kg)'], ['v', 'الانطلاق v (m/s)'], ['p', 'الزخم p = mv (kg·m/s)'], ['K', 'الطاقة الحركية (eV)'], ['L', 'طول موجة دي برولي λ = h/mv', 1], ['R', 'λ / d'], ['N', 'عدد الجسيمات']]);
    const G = ui.graph();
    noteB(ui, '<b>وزاري:</b> لكل جسيم متحرك موجة مرافقة طولها <b>λ = h / mv</b>. للإلكترون المعجَّل بفرق جهد ΔV: <b>KE = eΔV</b> ثم <b>v = √(2KE/m)</b>. تظهر الصفة الموجية (الأهداب) فقط عندما يكون λ قريباً من أبعاد الحاجز (المسافات بين الذرات نحو <b>10⁻¹⁰ m</b>)؛ أما الكرة فطول موجتها نحو <b>10⁻³³ m</b> فلا يمكن ملاحظة صفتها الموجية.');
    function hit() {
      const T = TGT[S.tgt], th = -T.TM + pick(C) / NB * 2 * T.TM;
      dots.push({ th, r: Math.random() }); if (dots.length > 6000) dots.shift();
      hist[clamp(Math.floor((th + T.TM) / (2 * T.TM) * HB), 0, HB - 1)]++; nHit++;
      return th;
    }
    function caption(P) {
      const T = TGT[S.tgt], ratio = P.lam / T.d, nm = P.lam * 1e9;
      if (S.part === 'ball') return `كرة كتلتها <b>0.221 kg</b> بانطلاق <b>${S.v} m/s</b>: طول موجتها <b>λ = h/mv = ${sci(P.lam)} m</b> أصغر بكثير من أي فتحة، فتسلك الكرة سلوك <b>جسيم</b> فقط: تمر من أحد الشقين وتصنع حزمتين خلفهما، ولا تظهر أهداب تداخل.`;
      const nm1 = P.lam < 1e-10 ? `${(nm * 1000).toFixed(1)} pm` : `${nm.toFixed(3)} nm`;
      if (ratio > 1) return `${PART[S.part][0]} معجَّل بفرق جهد <b>${fmtV(S.V)}</b>: <b>λ = ${nm1}</b> أكبر من المسافة d بين الفتحات، فلا توجد رتب انعراج جانبية (<b>sinθ = λ/d > 1</b>)، والجسيمات تنتشر في هدب مركزي عريض. <b>زد فرق الجهد</b> لتقصير λ.`;
      if (ratio < 0.006) return `${PART[S.part][0]} معجَّل بفرق جهد <b>${fmtV(S.V)}</b>: <b>λ = ${nm1}</b> صغير جداً مقارنة بـ d، فالأهداب متقاربة جداً لا يميّزها الكاشف. <b>الجسيم الأثقل له λ أقصر</b> عند الطاقة نفسها. قلّل الجهد أو اختر الإلكترون.`;
      return `كل نقطة على الشاشة هي <b>${PART[S.part][0]} واحد</b> وصل في موضع عشوائي، لكن تراكم النقاط يرسم <b>أهداب تداخل</b> كالموجة تماماً: λ = h/mv = <b>${nm1}</b>، وأول هدب مضيء جانبي عند <b>sinθ = λ/d = ${ratio.toFixed(3)}</b>. زد ΔV: يزداد الزخم فيقصر λ وتتقارب الأهداب.`;
    }
    return {
      step(dt) {
        rebuild();
        acc += dt * S.rate; while (acc > 1) { acc--; fl.push({ t: 0, y0: (Math.random() - .5) * 0.6, th: null }); }
        for (let i = fl.length - 1; i >= 0; i--) { const f = fl[i]; f.t += dt; if (f.th == null && f.t > 0.55) f.th = hit(); if (f.t > 1.1) fl.splice(i, 1); }
      },
      draw(g, w, hh) {
        g.clearRect(0, 0, w, hh); rebuild();
        const T = TGT[S.tgt], P = phys(), wide = w > 700, G2 = screenGeo(w, hh, capH(api), T.TM, wide), { sx, sy, R, gun } = G2;
        const ball = S.part === 'ball';
        // gun
        g.fillStyle = '#2b3359'; H.rr(g, gun - 16, sy - 16, 40, 32, 6); g.fill(); g.fillStyle = '#ef4444'; g.fillRect(gun + 22, sy - 5, 8, 10);
        H.text(g, ball ? 'قاذف' : 'مدفع', gun + 4, sy + 30, { s: 12, c: '#cbd5ff' });
        if (!ball && wide) H.text(g, `ΔV = ${fmtV(S.V)}`, gun + 4, sy - 28, { s: 12, c: '#fde68a', dir: 'ltr' });
        // incident wave fronts (spacing ∝ λ, scaled)
        const lpx = clamp(P.lam / T.d * 40, 0, 46);
        if (lpx > 2.5) { g.save(); g.strokeStyle = 'rgba(167,139,250,.35)'; g.lineWidth = 1.2; const off = (performance.now() / 1000 * 30) % lpx; for (let x = gun + 34 + off; x < sx - 6; x += lpx) { g.beginPath(); g.moveTo(x, sy - 24); g.lineTo(x, sy + 24); g.stroke(); } g.restore(); }
        // barrier
        g.fillStyle = '#94a3b8';
        if (S.tgt === 'double' || ball) { const gp = 9; g.fillRect(sx - 3, G2.top, 6, sy - gp - 3 - G2.top); g.fillRect(sx - 3, sy - gp + 3, 6, 2 * gp - 6); g.fillRect(sx - 3, sy + gp + 3, 6, G2.bot - sy - gp - 3); }
        else { g.fillStyle = 'rgba(148,163,184,.25)'; g.fillRect(sx - 6, sy - 40, 12, 80); g.fillStyle = '#cbd5e1'; for (let j = -4; j <= 4; j++) for (let k = 0; k < 2; k++) { g.beginPath(); g.arc(sx - 3 + k * 6, sy + j * 9, 2.4, 0, 7); g.fill(); } }
        if (S.tgt === 'crystal' && !ball) H.text(g, T.name, sx, sy + 62, { s: 12, c: '#cbd5ff' }); else H.text(g, ball ? 'شقان متباعدان 10 cm' : T.name, sx, G2.top - 10, { s: 12, c: '#cbd5ff' });
        // diverging wavefronts after slit
        if (lpx > 2.5) { g.save(); g.strokeStyle = 'rgba(167,139,250,.18)'; const off = (performance.now() / 1000 * 30) % lpx; for (let r = off + 6; r < R - 4; r += lpx) { g.beginPath(); g.arc(sx, sy, r, -T.TM, T.TM); g.stroke(); } g.restore(); }
        drawArc(g, G2, T.TM, I, hist, dots);
        if (wide) H.text(g, 'شاشة الكشف', sx + R * Math.cos(T.TM) - 8, sy - R * Math.sin(T.TM) - 4, { s: 12, c: '#cbd5ff', a: 'right' });
        // particles in flight
        for (const f of fl) {
          let x, y;
          if (f.t < 0.55) { x = gun + 30 + (sx - gun - 30) * f.t / 0.55; y = sy + f.y0 * 10 * (1 - f.t / 0.55); }
          else { const r = R * (f.t - 0.55) / 0.55; x = sx + r * Math.cos(f.th); y = sy + r * Math.sin(f.th); }
          g.beginPath(); g.arc(x, y, ball ? 5 : 3, 0, 7); g.fillStyle = ball ? '#fb923c' : S.part === 'p' ? '#f87171' : '#38bdf8'; g.fill();
        }
        // info
        const nm = P.lam * 1e9;
        if (wide) H.text(g, `λ = h/mv = ${sci(P.lam)} m`, 20, hh - capH(api) - 10, { s: 14, c: '#fde68a', dir: 'ltr', a: 'left' });
        // meters
        Mt.m.textContent = sci(P.m); Mt.v.textContent = sci(P.v); Mt.p.textContent = sci(P.p); Mt.K.textContent = ball ? sci(P.KE / qe) : sci(P.KE / qe, 3);
        Mt.L.textContent = nm >= 0.001 ? `${nm.toFixed(4)} nm` : sci(P.lam) + ' m'; Mt.R.textContent = ball ? '≈ 0' : sci(P.lam / T.d, 3); Mt.N.textContent = nHit;
        capB(api, caption(P));
        // panel: histogram vs theory
        const deg = T.TM * 180 / Math.PI, Q = H.plot(G, { x0: -deg, x1: deg, y0: 0, y1: 1.1, xl: 'θ (°)', yl: 'عدد الوصول', xt: S.tgt === 'double' ? [-45, -30, -15, 0, 15, 30, 45] : [-60, -30, 0, 30, 60] });
        let hm = 0; for (const v of hist) hm = Math.max(hm, v);
        if (hm > 0) { Q.g.fillStyle = 'rgba(56,189,248,.6)'; const bw = (Q.X(deg) - Q.X(-deg)) / HB; for (let i = 0; i < HB; i++) if (hist[i]) { const y = Q.Y(hist[i] / hm); Q.g.fillRect(Q.X(-deg) + i * bw, y, Math.max(1, bw - .5), Q.Y(0) - y); } }
        let im = 0; for (const v of I) im = Math.max(im, v); const pts = []; for (let i = 0; i < NB; i++) pts.push([Q.X(-deg + (i + .5) / NB * 2 * deg), Q.Y(I[i] / im)]); line(Q.g, pts, '#facc15', 1.6);
      },
    };
  }

  // ============================== 3. UNCERTAINTY ==============================
  function uncert(api, ui, pre) {
    const S = { dx: clamp(num(pre.dx, 0.5), 0.03, 2), V: clamp(num(pre.V, 100), 10, 5000), rate: 50 };
    const TM = 80 * Math.PI / 180, NB = 400, HB = 120;
    let I, C, key = '', dots = [], hist = new Float64Array(HB), fl = [], acc = 0, nHit = 0;
    const phys = () => { const KE = qe * S.V, v = Math.sqrt(2 * KE / me), p = me * v, lam = h / p, dx = S.dx * 1e-9, s1 = lam / dx; return { KE, v, p, lam, dx, s1, th1: s1 < 1 ? Math.asin(s1) : null, dp: h / dx }; };
    function rebuild() { const k = S.dx + '|' + S.V; if (k === key) return; key = k; const P = phys(); I = buildPattern(th => sinc2(Math.PI * P.dx * Math.sin(th) / P.lam), TM, NB, 0.3); C = cdf(I); dots = []; hist = new Float64Array(HB); fl = []; nHit = 0; }
    ui.slider('عرض الشق Δx (اللادقة في الموضع)', 0.03, 2, 0.01, S.dx, v => v.toFixed(2) + ' nm', v => { S.dx = v; });
    logSlider(ui, 'فرق جهد تعجيل الإلكترونات', 10, 5000, S.V, fmtV, v => { S.V = v; });
    ui.slider('معدل الإطلاق', 1, 200, 1, S.rate, v => v + ' /s', v => { S.rate = v; });
    const rr = ui.row();
    ui.button(rr, '⏩ أطلق 2000', 'go', () => { for (let i = 0; i < 2000; i++) hit(); });
    ui.button(rr, '🧹 امسح', '', () => { key = ''; });
    const Mt = ui.meters([['x', 'Δx (m)'], ['L', 'λ (m)'], ['p', 'الزخم p (kg·m/s)'], ['t', 'θ₁ أول انعدام'], ['d', 'Δp ≈ p sinθ₁ = h/Δx (kg·m/s)', 1], ['r', 'Δx·Δp ÷ (h/4π)', 1]]);
    const G = ui.graph();
    noteB(ui, '<b>مبدأ اللادقة لهايزنبرك:</b> لا يمكن تحديد موضع الجسيم وزخمه في آن واحد بدقة تامة: <b>Δx·Δp ≥ h/4π</b>. هنا الشق يحدد الموضع العمودي بلادقة Δx، فيكتسب الإلكترون زخماً عمودياً غير معلوم ضمن الانعراج. <b>تضييق الشق</b> (Δx أصغر) يجعل النمط <b>أعرض</b> (Δp أكبر). إذا كانت <b>Δx = 0</b> فإن <b>Δp → ∞</b>.');
    function hit() { const th = -TM + pick(C) / NB * 2 * TM; dots.push({ th, r: Math.random() }); if (dots.length > 6000) dots.shift(); hist[clamp(Math.floor((th + TM) / (2 * TM) * HB), 0, HB - 1)]++; nHit++; return th; }
    return {
      step(dt) { rebuild(); acc += dt * S.rate; while (acc > 1) { acc--; fl.push({ t: 0, y0: (Math.random() - .5), th: null }); } for (let i = fl.length - 1; i >= 0; i--) { const f = fl[i]; f.t += dt; if (f.th == null && f.t > 0.55) f.th = hit(); if (f.t > 1.1) fl.splice(i, 1); } },
      draw(g, w, hh) {
        g.clearRect(0, 0, w, hh); rebuild();
        const P = phys(), wide = w > 700, G2 = screenGeo(w, hh, capH(api), TM, wide), { sx, sy, R, gun } = G2;
        const gp = clamp(S.dx / 2 * 50, 1.5, 50);
        // beam
        g.fillStyle = 'rgba(56,189,248,.08)'; g.fillRect(gun + 30, sy - 26, sx - gun - 30, 52);
        g.fillStyle = '#2b3359'; H.rr(g, gun - 16, sy - 16, 40, 32, 6); g.fill(); H.text(g, 'مدفع إلكتروني', gun + 4, sy + 30, { s: 12, c: '#cbd5ff' });
        // barrier with single slit
        g.fillStyle = '#94a3b8'; g.fillRect(sx - 3, G2.top, 6, sy - gp - G2.top); g.fillRect(sx - 3, sy + gp, 6, G2.bot - sy - gp);
        H.arrow(g, sx - 16, sy - gp - 14, sx - 16, sy - gp, '#fde68a', 1.5, 5); H.arrow(g, sx - 16, sy + gp + 14, sx - 16, sy + gp, '#fde68a', 1.5, 5);
        H.text(g, 'Δx', sx - 30, sy, { s: 14, c: '#fde68a', dir: 'ltr' });
        // cone of first minimum
        const th1 = P.th1 == null ? Math.PI / 2 : P.th1;
        g.save(); g.fillStyle = 'rgba(250,204,21,.08)'; g.beginPath(); g.moveTo(sx, sy); g.arc(sx, sy, R, -Math.min(th1, TM), Math.min(th1, TM)); g.closePath(); g.fill(); g.restore();
        if (P.th1 != null) { line(g, [[sx, sy], [sx + R * Math.cos(th1), sy - R * Math.sin(th1)]], '#facc15', 1.2, [5, 4]); line(g, [[sx, sy], [sx + R * Math.cos(th1), sy + R * Math.sin(th1)]], '#facc15', 1.2, [5, 4]); H.text(g, `θ₁ = ${(th1 * 180 / Math.PI).toFixed(1)}°`, sx + 40 + 30 * Math.cos(th1 / 2), sy - 12 - 30 * Math.sin(th1 / 2), { s: 12, c: '#facc15', dir: 'ltr', a: 'left' }); }
        drawArc(g, G2, TM, I, hist, dots);
        for (const f of fl) {
          let x, y;
          if (f.t < 0.55) { x = gun + 30 + (sx - gun - 30) * f.t / 0.55; y = sy + f.y0 * Math.min(gp, 20); }
          else { const r = R * (f.t - 0.55) / 0.55; x = sx + r * Math.cos(f.th); y = sy + r * Math.sin(f.th); }
          g.beginPath(); g.arc(x, y, 3, 0, 7); g.fillStyle = '#38bdf8'; g.fill();
        }
        // momentum triangle
        const bx = wide ? gun + 10 : 14, by = wide ? G2.top + 75 : G2.top + 34, pl = wide ? 120 : 60, dpl = clamp(pl * P.s1, 2, pl * 1.1);
        H.arrow(g, bx, by, bx + pl, by, '#38bdf8', 2.5, 8); H.arrow(g, bx + pl, by, bx + pl, by + dpl * 0.5, '#f472b6', 2.5, 7); H.arrow(g, bx + pl, by, bx + pl, by - dpl * 0.5, '#f472b6', 2.5, 7);
        H.text(g, 'p', bx + pl / 2, by - 10, { s: 13, c: '#38bdf8', dir: 'ltr' }); H.text(g, 'Δp', bx + pl + 18, by - dpl * 0.25 - 6, { s: 13, c: '#f472b6', dir: 'ltr' });
        const ratio = (P.dx * P.dp) / (h / (4 * Math.PI));
        if (wide) H.text(g, `Δx·Δp = ${sci(P.dx * P.dp)} J·s  ≥  h/4π = ${sci(h / 4 / Math.PI)} J·s`, 20, hh - capH(api) - 10, { s: wide ? 14 : 12, c: '#86efac', dir: 'ltr', a: 'left' });
        Mt.x.textContent = sci(P.dx); Mt.L.textContent = sci(P.lam); Mt.p.textContent = sci(P.p); Mt.t.textContent = P.th1 == null ? '> 90°' : (P.th1 * 180 / Math.PI).toFixed(1) + '°';
        Mt.d.textContent = sci(P.dp); Mt.r.textContent = ratio.toFixed(2) + '  (≥ 1 ✓)';
        capB(api, P.th1 == null
          ? `الشق (<b>${S.dx.toFixed(2)} nm</b>) أضيق من طول موجة الإلكترون (<b>${(P.lam * 1e9).toFixed(3)} nm</b>): تحديد الموضع دقيق جداً، لذا <b>تنتشر الإلكترونات في كل الاتجاهات</b> — لادقة كبيرة جداً في الزخم العمودي <b>Δp = h/Δx = ${sci(P.dp)} kg·m/s</b>.`
          : `الشق يحدد الموضع العمودي للإلكترون بلادقة <b>Δx = ${S.dx.toFixed(2)} nm</b>، فيتوزع الزخم العمودي ضمن <b>Δp ≈ p sinθ₁ = h/Δx = ${sci(P.dp)} kg·m/s</b>. ضيّق الشق: يتسع النمط ويكبر Δp، لكن الحاصل Δx·Δp يبقى أكبر من h/4π.`);
        const Q = H.plot(G, { x0: 0, x1: 2, y0: 0, y1: 5e-24, xl: 'Δx (nm)', yl: 'Δp (×10⁻²⁴)', xt: [0.5, 1, 1.5] });
        const a = [], b = []; for (let x = 0.03; x <= 2; x += 0.01) { a.push([Q.X(x), Q.Y(Math.min(6e-24, h / (x * 1e-9)))]); b.push([Q.X(x), Q.Y(Math.min(6e-24, h / (4 * Math.PI * x * 1e-9)))]); }
        Q.g.save(); Q.g.beginPath(); Q.g.rect(Q.X(0), Q.Y(5e-24), Q.X(2) - Q.X(0), Q.Y(0) - Q.Y(5e-24)); Q.g.clip();
        line(Q.g, a, '#f472b6', 2.2); line(Q.g, b, '#94a3b8', 1.6, [5, 4]);
        Q.g.fillStyle = '#fff'; Q.g.beginPath(); Q.g.arc(Q.X(S.dx), Q.Y(Math.min(5e-24, P.dp)), 5, 0, 7); Q.g.fill(); Q.g.restore();
        [1, 2, 3, 4].forEach(v => H.text(Q.g, String(v), Q.X(0) - 10, Q.Y(v * 1e-24), { s: 10, c: '#7f8bbd', dir: 'ltr' }));
        H.text(Q.g, 'Δp = h/Δx', Q.X(1.3), Q.Y(1.4e-24), { s: 11, c: '#f472b6', dir: 'ltr' }); H.text(Q.g, 'الحد h/4πΔx', Q.X(1.3), Q.Y(0.25e-24), { s: 11, c: '#94a3b8' });
      },
    };
  }

  // ============================== 4. RELATIVITY ==============================
  function rel(api, ui, pre) {
    let b0 = num(pre.v, 0.8); if (b0 > 1) b0 = b0 / c; // accepts fraction of c (or m/s)
    const S = { b: clamp(b0, 0, 0.99), t: 0, x: 0, trail: [] };
    const gam = () => 1 / Math.sqrt(1 - S.b * S.b);
    const sB = ui.slider('سرعة المركبة v (نسبة إلى c)', 0, 0.99, 0.01, S.b, v => v.toFixed(2) + ' c', v => { S.b = v; S.trail = []; });
    const r1 = ui.row();
    ui.button(r1, '0.6c', '', () => sB.set(0.6)); ui.button(r1, '0.8c', '', () => sB.set(0.8));
    const r2 = ui.row();
    ui.button(r2, '0.99c', 'gold', () => sB.set(0.99)); ui.button(r2, '⟲ صفّر الساعتين', '', () => { S.t = 0; S.trail = []; });
    const Mt = ui.meters([['b', 'v (m/s)'], ['g', 'γ = 1/√(1−v²/c²)'], ['t', 't عند t0 = 1 s'], ['L', 'L عند L0 = 100 m'], ['m', 'm عند m0 = 1 kg'], ['k', 'KE = (m−m0)c² (J)'], ['mc', 'مسافة الميون كلاسيكياً v·t0 (m)'], ['mr', 'مسافة الميون نسبياً γ·v·t0 (m)']]);
    const G = ui.graph();
    noteB(ui, '<b>وزاري — نتائج النسبية الخاصة:</b> <b>تمدد الزمن</b> <b>t = γ t0</b> (الساعة المتحركة أبطأ)، <b>انكماش الطول</b> <b>L = L0/γ</b> باتجاه الحركة فقط، <b>الكتلة النسبية</b> <b>m = γ m0</b>. عند السرعات الصغيرة γ ≈ 1 فتعود قوانين نيوتن. ولا يمكن لجسم مادي بلوغ c لأن γ → ∞.');
    return {
      step(dt) { S.t += dt; },
      draw(g, w, hh) {
        g.clearRect(0, 0, w, hh);
        const ga = gam(), ch = capH(api), wide = w > 700, top = 44, avH = hh - ch - top;
        const trackH = wide ? Math.min(250, avH * 0.56) : Math.min(170, avH * 0.5), Hc = trackH * 0.42, cvis = 2 * Hc / 1.0; // light clock: one tick (up & down) = 1 s proper time
        const yb = top + trackH * 0.78, ytop = yb - Hc;
        // ground clock
        const gx = wide ? 60 : 34;
        const triang = tt => { const f = tt % 1; return f < .5 ? f * 2 : 2 - f * 2; };
        const drawClock = (x, tt, col, wd) => { g.fillStyle = '#cbd5e1'; g.fillRect(x - wd / 2, ytop - 4, wd, 4); g.fillRect(x - wd / 2, yb, wd, 4); const yy = yb - triang(tt) * Hc; g.beginPath(); g.arc(x, yy, 4.5, 0, 7); g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 10; g.fill(); g.shadowBlur = 0; };
        drawClock(gx, S.t, '#fde68a', 28);
        H.text(g, 'ساعة الراصد الساكن', wide ? gx : 4, yb + 18, { s: 12, c: '#fde68a', a: wide ? 'center' : 'left' });
        H.text(g, `t = ${S.t.toFixed(1)} s`, gx, ytop - 16, { s: 13, c: '#fde68a', dir: 'ltr' });
        // ground line
        line(g, [[gx + 30, yb + 34], [w - 10, yb + 34]], '#334155', 2);
        // ship
        const x0 = gx + 50, x1 = w - 20, L0px = Math.min(220, (x1 - x0) * 0.4), Lpx = L0px / ga;
        const vpx = S.b * cvis, span = x1 - x0 + L0px;
        const xs = x0 - L0px + ((S.t * vpx) % span); // ship tail
        const tp = S.t / ga; // proper time on the ship
        const cxs = xs + Lpx / 2, yy = yb - triang(tp) * Hc;
        S.trail.push([cxs, yy]); if (S.trail.length > 240) S.trail.shift();
        for (let i = 1; i < S.trail.length; i++) if (S.trail[i][0] < S.trail[i - 1][0]) { S.trail = S.trail.slice(i); break; }
        g.save(); g.beginPath(); g.rect(x0 - 4, top, x1 - x0 + 8, trackH + 30); g.clip();
        // rest-length ghost
        g.setLineDash([5, 4]); g.strokeStyle = 'rgba(148,163,184,.5)'; H.rr(g, xs, ytop - 14, L0px, Hc + 32, 14); g.stroke(); g.setLineDash([]);
        g.fillStyle = 'rgba(37,99,235,.35)'; g.strokeStyle = '#60a5fa'; g.lineWidth = 2; H.rr(g, xs, ytop - 14, Lpx, Hc + 32, Math.min(14, Lpx / 2)); g.fill(); g.stroke();
        line(g, S.trail, 'rgba(250,204,21,.7)', 1.5);
        drawClock(cxs, tp, '#facc15', Math.min(26, Lpx * 0.7));
        g.restore();
        H.text(g, `ساعة المركبة: t0 = ${tp.toFixed(1)} s`, clamp(cxs, x0 + 70, x1 - 70), ytop - 30, { s: 13, c: '#93c5fd' });
        H.text(g, S.b > 0 ? (wide ? `المسار القطري للضوء (كما يراه الراصد الساكن) أطول، فالدقة أبطأ γ = ${ga.toFixed(2)} مرة` : `دقات المركبة أبطأ γ = ${ga.toFixed(2)} مرة`) : 'المركبة ساكنة: الساعتان متزامنتان', wide ? (x0 + x1) / 2 : w / 2, yb + (wide ? 50 : 48), { s: 12, c: '#cbd5ff' });
        // bars
        const by = top + trackH + (wide ? 52 : 40), bh = Math.max(84, hh - ch - by - 6), rowH = bh / 3, bx0 = wide ? 150 : 60, bw = w - bx0 - (wide ? 70 : 120), sc = Math.max(2, ga);
        const rows = [['الزمن', 't0 = 1 s', 1, 't = γt0', ga, ' s'], ['الطول', 'L0 = 100 m', 1, 'L = L0/γ', 1 / ga, ' m', 100], ['الكتلة', 'm0 = 1 kg', 1, 'm = γm0', ga, ' kg']];
        rows.forEach((r, i) => {
          const y = by + i * rowH; H.text(g, r[0], bx0 - 14, y + rowH * 0.38, { s: 14, c: '#e8ecff', a: 'right' });
          const k = r[6] || 1, b1 = rowH * 0.28;
          g.fillStyle = '#64748b'; g.fillRect(bx0, y + 4, bw * r[2] / sc, b1); g.fillStyle = ['#fde68a', '#60a5fa', '#f472b6'][i]; g.fillRect(bx0, y + 8 + b1, bw * r[4] / sc, b1);
          H.text(g, r[1], bx0 + bw * r[2] / sc + 6, y + 4 + b1 / 2, { s: 11, c: '#cbd5e1', a: 'left', dir: 'ltr' });
          H.text(g, `${r[3]} = ${(r[4] * k).toPrecision(4)}${r[5]}`, bx0 + bw * r[4] / sc + 6, y + 8 + b1 * 1.5, { s: 12, c: '#fff', a: 'left', dir: 'ltr' });
        });
        // meters
        Mt.b.textContent = sci(S.b * c, 3); Mt.g.textContent = ga.toFixed(4); Mt.t.textContent = ga.toFixed(3) + ' s'; Mt.L.textContent = (100 / ga).toFixed(2) + ' m'; Mt.m.textContent = ga.toFixed(3) + ' kg'; Mt.k.textContent = sci((ga - 1) * c * c);
        const dCl = S.b * c * 2.2e-6, dRel = dCl * ga;
        Mt.mc.textContent = dCl.toFixed(0); Mt.mr.textContent = dRel.toFixed(0);
        capB(api, S.b < 0.1 ? `عند <b>v = ${S.b.toFixed(2)}c</b> يكون γ = ${ga.toFixed(4)} ≈ 1: التأثيرات النسبية مهملة، وهذا سبب صلاحية الميكانيك الكلاسيكي في حياتنا اليومية. <b>زد السرعة</b>.`
          : `عند <b>v = ${S.b.toFixed(2)}c</b> يكون <b>γ = ${ga.toFixed(3)}</b>: كل ثانية على المركبة تقابل <b>${ga.toFixed(2)} s</b> عند الراصد الساكن (تمدد الزمن)، وطول المركبة يقيسه الراصد الساكن <b>${(100 / ga).toFixed(1)} m</b> بدلاً من 100 m (انكماش الطول)، وكتلتها تصبح <b>${ga.toFixed(2)}</b> ضعف كتلتها السكونية.`);
        const Q = H.plot(G, { x0: 0, x1: 1, y0: 0, y1: 8, xl: 'v/c', yl: 'γ', xt: [0.2, 0.4, 0.6, 0.8] });
        const pts = []; for (let b = 0; b <= 0.992; b += 0.004) pts.push([Q.X(b), Q.Y(1 / Math.sqrt(1 - b * b))]); line(Q.g, pts, '#60a5fa', 2.4);
        const p2 = []; for (let b = 0; b <= 0.992; b += 0.004) p2.push([Q.X(b), Q.Y(Math.sqrt(1 - b * b))]); line(Q.g, p2, '#94a3b8', 1.4, [4, 4]);
        Q.g.fillStyle = '#fff'; Q.g.beginPath(); Q.g.arc(Q.X(S.b), Q.Y(ga), 5, 0, 7); Q.g.fill();
        H.text(Q.g, 'L/L0 = 1/γ', Q.X(0.3), Q.Y(1.5), { s: 11, c: '#94a3b8', dir: 'ltr' }); [2, 4, 6].forEach(v => H.text(Q.g, String(v), Q.X(0) - 8, Q.Y(v), { s: 10, c: '#7f8bbd', dir: 'ltr' }));
      },
    };
  }

  // ============================== 5. E = mc² ==============================
  function emc2(api, ui, pre) {
    const S = { m: clamp(num(pre.m, 2 * me), 1e-31, 1000), t: 0 };
    const REF = [['فوتون ضوء مرئي واحد', 3.2e-19], ['انشطار نواة يورانيوم واحدة', 3.2e-11], ['لتر واحد من البنزين', 3.4e7], ['طن واحد من TNT', 4.2e9], ['قنبلة هيروشيما', 6.3e13], ['ما تشعه الشمس في ثانية واحدة', 3.8e26]];
    const sM = logSlider(ui, 'الكتلة المتحولة كلياً إلى طاقة m', 1e-31, 1000, S.m, v => sci(v) + ' kg', v => { S.m = v; S.t = 0; });
    const r1 = ui.row();
    ui.button(r1, 'فناء زوج <span dir="ltr">e⁻ + e⁺</span>', 'gold', () => sM.setV(2 * me));
    ui.button(r1, '<span dir="ltr">p + p̄</span>', '', () => sM.setV(2 * mp));
    const r2 = ui.row();
    ui.button(r2, 'غرام واحد <span dir="ltr">1 g</span>', '', () => sM.setV(1e-3)); ui.button(r2, 'كيلوغرام <span dir="ltr">1 kg</span>', '', () => sM.setV(1));
    const Mt = ui.meters([['m', 'm (kg)'], ['E', 'E = mc² (J)'], ['M', 'E (MeV)'], ['k', 'E (kWh)'], ['g', 'يكافئ لترات بنزين'], ['T', 'يكافئ أطنان TNT'], ['p', 'طاقة كل فوتون γ وطوله الموجي', 1]]);
    const G = ui.graph();
    noteB(ui, '<b>وزاري — تكافؤ الكتلة والطاقة:</b> <b>E = mc²</b> حيث <b>c² = 9×10¹⁶ m²/s²</b>، فكتلة صغيرة جداً تكافئ طاقة هائلة: <b>1 g ↔ 9×10¹³ J</b>. عند <b>فناء الزوج</b> يلتقي الإلكترون بضديده البوزترون فتتحول كتلتاهما كلياً إلى فوتوني γ متعاكسين، طاقة كل منهما 0.511 MeV (حفظ الزخم والطاقة). الكتلة بالكيلوغرام دائماً.');
    const pair = () => Math.abs(S.m / (2 * me) - 1) < 0.02 ? ['e⁻', 'e⁺'] : Math.abs(S.m / (2 * mp) - 1) < 0.02 ? ['p', 'p̄'] : null;
    return {
      step(dt) { S.t = (S.t + dt) % 3.2; },
      draw(g, w, hh) {
        g.clearRect(0, 0, w, hh);
        const E = S.m * c * c, ch = capH(api), wide = w > 700, top = 44, avH = hh - ch - top;
        const aH = wide ? Math.min(230, avH * 0.45) : Math.min(120, avH * 0.38), cy = top + aH / 2, cx = wide ? w * 0.45 : w * 0.5, pr = pair();
        const rad = clamp(6 + (Math.log10(S.m) + 31) * 0.9, 7, wide ? 36 : 24), t = S.t, approach = Math.min(1, t / 1.2), sepMax = Math.min(w * 0.33, 300);
        g.save(); g.beginPath(); g.rect(0, top + 14, w, aH - 26); g.clip();
        if (t < 1.2) {
          const d = sepMax * (1 - approach);
          [[-1, '#38bdf8', pr ? pr[0] : 'm/2 مادة'], [1, '#f472b6', pr ? pr[1] : 'm/2 مادة مضادة']].forEach(([s, col, lab]) => { const x = cx + s * (d + rad); g.beginPath(); g.arc(x, cy, rad, 0, 7); g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 12; g.fill(); g.shadowBlur = 0; H.text(g, lab, x, cy - rad - 14, { s: 13, c: col }); H.arrow(g, x - s * (rad + 4), cy, x - s * (rad + 24), cy, col, 2, 7); });
        } else {
          const tt = t - 1.2;
          if (tt < 0.4) { g.beginPath(); g.arc(cx, cy, 10 + tt * 140, 0, 7); g.fillStyle = `rgba(255,255,255,${0.9 - tt * 2})`; g.fill(); }
          const n = pr ? 2 : 12, dist = tt * sepMax / 1.6;
          for (let k = 0; k < n; k++) {
            const a = pr ? (k ? Math.PI : 0) + 0.35 : k / n * 2 * Math.PI;
            g.save(); g.translate(cx + dist * Math.cos(a), cy + dist * Math.sin(a)); g.rotate(a); g.strokeStyle = '#c4b5fd'; g.lineWidth = 2.4; g.shadowColor = '#a78bfa'; g.shadowBlur = 10; g.beginPath();
            for (let i = -16; i <= 16; i++) { const yy = 5 * Math.exp(-i * i / 90) * Math.sin(i * 1.6); i === -16 ? g.moveTo(i, yy) : g.lineTo(i, yy); } g.stroke(); g.restore();
            if (pr && k === 0) H.text(g, `γ  ${(E / 2 / qe / 1e6).toFixed(3)} MeV`, cx + dist * Math.cos(a) + 20, cy + dist * Math.sin(a) + 22, { s: 12, c: '#c4b5fd', dir: 'ltr', a: 'left' });
          }
        }
        g.restore();
        if (wide) H.text(g, pr ? (pr[0] === 'e⁻' ? 'فناء الزوج: e⁻ + e⁺ → γ + γ' : 'فناء: p + p̄ → طاقة إشعاعية') : 'تحول الكتلة كلياً إلى طاقة إشعاعية (مادة + مادة مضادة)', cx, top + 4, { s: 13, c: '#e8ecff' });
        H.text(g, `E = mc² = ${sci(S.m)} × (3×10⁸)² = ${sci(E)} J`, cx, top + aH + 2, { s: wide ? 16 : 13, c: '#fde68a', dir: 'ltr' });
        // log comparison chart
        const P = { x: 8, y: top + aH + 18, w: w - 16, h: Math.max(130, avH - aH - 22) };
        const A = axes(g, P, { x0: -20, x1: 28, y0: 0, y1: REF.length + 1, xl: 'log₁₀ E (J)', yl: '', xt: [-20, -12, -4, 4, 12, 20, 28], fx: v => '10' + String(v).split('').map(ch => SUP[ch]).join(''), L: 14 });
        const rh = A.H / (REF.length + 1);
        REF.forEach(([n, e], i) => {
          const y = A.Y0 + (i + 0.5) * rh, xe = A.X(Math.log10(e)); g.fillStyle = 'rgba(148,163,184,.35)'; g.fillRect(A.X0, y - rh * 0.3, xe - A.X0, rh * 0.6);
          const right = xe > A.X0 + A.W * 0.55; H.text(g, n, right ? xe - 6 : xe + 6, y, { s: 11, c: '#e2e8f0', a: right ? 'right' : 'left' });
        });
        const yE = A.Y0 + (REF.length + 0.5) * rh, xE = A.X(Math.log10(E));
        g.fillStyle = '#facc15'; g.fillRect(A.X0, yE - rh * 0.34, xE - A.X0, rh * 0.68); H.text(g, `E = mc² = ${sci(E)} J`, xE > A.X0 + A.W * 0.55 ? xE - 6 : xE + 6, yE, { s: 12, c: xE > A.X0 + A.W * 0.55 ? '#1a1a1a' : '#fde68a', a: xE > A.X0 + A.W * 0.55 ? 'right' : 'left', dir: 'ltr' });
        line(g, [[xE, A.Y0], [xE, A.Y0 + A.H]], 'rgba(250,204,21,.6)', 1.2, [4, 4]);
        // meters
        Mt.m.textContent = sci(S.m, 3); Mt.E.textContent = sci(E, 3); Mt.M.textContent = sci(E / qe / 1e6, 3); Mt.k.textContent = sci(E / 3.6e6, 3); Mt.g.textContent = sci(E / 3.4e7, 2); Mt.T.textContent = sci(E / 4.2e9, 2);
        Mt.p.textContent = pr ? `${sci(E / 2 / qe / 1e6, 3)} MeV ، λ = ${sci(h * c / (E / 2))} m` : '—';
        let best = REF[0]; REF.forEach(r => { if (r[1] <= E) best = r; });
        capB(api, pr && pr[0] === 'e⁻' ? `إلكترون وبوزترون كتلتهما معاً <b>${sci(S.m)} kg</b> يفنيان، فتتحول كتلتهما كلياً إلى فوتوني γ متعاكسين طاقتهما الكلية <b>E = mc² = ${sci(E)} J</b> = <b>${(E / qe / 1e6).toFixed(3)} MeV</b> ، أي <b>${(E / 2 / qe / 1e6).toFixed(3)} MeV</b> لكل فوتون (بأخذ c = 3×10⁸ m/s).`
          : `الكتلة <b>${sci(S.m)} kg</b> تكافئ <b>${sci(E)} J</b>. معامل التحويل <b>c² = 9×10¹⁶ m²/s²</b> كبير جداً، لذلك ${S.m >= 1e-3 ? `غرام واحد فقط يكافئ نحو <b>${sci(9e13 / 4.2e9, 1)}</b> طن من TNT` : `حتى هذه الكتلة الضئيلة تعطي طاقة أكبر من «${best[0]}»`}. حرّك المنزلق: الطاقة تتناسب <b>طردياً</b> مع الكتلة.`);
        const Q = H.plot(G, { x0: -31, x1: 3, y0: -15, y1: 20, xl: 'log m (kg)', yl: 'log E (J)', xt: [-25, -15, -5] });
        line(Q.g, [[Q.X(-31), Q.Y(-31 + Math.log10(9e16))], [Q.X(3), Q.Y(3 + Math.log10(9e16))]], '#facc15', 2.4);
        Q.g.fillStyle = '#fff'; Q.g.beginPath(); Q.g.arc(Q.X(Math.log10(S.m)), Q.Y(Math.log10(E)), 5, 0, 7); Q.g.fill();
        H.text(Q.g, 'E = mc² (الميل = 1)', Q.X(-12), Q.Y(14), { s: 11, c: '#facc15' });
      },
    };
  }

  const MODES = { blackbody, debroglie, uncert, rel, emc2 };
  PHYS.register('quantum', {
    title: 'محاكي الفيزياء الحديثة', sub: 'الجسم الأسود، موجات دي برولي، مبدأ اللادقة، النسبية الخاصة، وتكافؤ الكتلة والطاقة',
    modes: [['blackbody', 'إشعاع الجسم الأسود'], ['debroglie', 'موجات دي برولي'], ['uncert', 'مبدأ اللادقة'], ['rel', 'النسبية الخاصة'], ['emc2', 'E = mc²']],
    create(api, ui, mode, pre) { pre = pre || {}; return (MODES[mode] || blackbody)(api, ui, pre); },
  });
})();
// Chapter 7 – solid-state electronics. Every mode is driven by a real device model:
//  bands  : intrinsic carrier density n = √(NcNv)(T/300)^1.5·exp(−Eg/2kT), ρ = 1/(q n μ); metal ρ = ρ0[1+α(T−293)]
//  rect   : transformer secondary Vp·sin ωt, silicon diodes (0.7 V drop + winding resistance), RL ‖ C integrated in time
//  led    : Shockley diode I = Is(e^{Vd/nVT}−1) in series with R; photon energy hf ≈ Eg, photon rate = ηI/e
//  solar  : I = Iph − I0(e^{V/nVT}−1) for a cell array, solved against the load line V = IR
//  photodiode : I = Iph + I0(1−e^{−Vd/VT}) + Vd/Rleak with Vd = V − IR (reverse positive)
//  zener  : softplus breakdown at Vz with dynamic resistance rz, node equation (Vin−Vo)/Rs = Iz + Vo/RL
//  trans  : Ebers–Moll (active region) I ∝ e^{VBE/VT}, IC = βIB clipped at saturation, VCE = VCC − IC·RC
(function () {
  const H = PHYS.H;
  const kB = 8.617e-5, VT = 0.02585, QE = 1.602e-19;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const num = (v, d) => (v === undefined || v === null || v === '' || isNaN(+v)) ? d : +v;
  const pick = (v, list, d) => list.indexOf(v) >= 0 ? v : d;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const sci = (v, d) => { if (!isFinite(v)) return '∞'; if (v === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(v))); const m = v / Math.pow(10, e); return m.toFixed(d == null ? 1 : d) + '×10' + String(e).split('').map(c => SUP[c]).join(''); };
  const si = (v, u, d) => {
    if (!isFinite(v)) return '∞'; d = d == null ? 2 : d; const a = Math.abs(v); if (a < 1e-15) return '0 ' + u;
    const P = [[1e-12, 'p'], [1e-9, 'n'], [1e-6, 'µ'], [1e-3, 'm'], [1, ''], [1e3, 'k'], [1e6, 'M']]; let p = P[0]; for (const q of P) if (a >= q[0] * 0.9995) p = q;
    if (a >= 1e9 || a < 1e-12) return sci(v) + ' ' + u; return (v / p[0]).toFixed(d) + ' ' + p[1] + u;
  };
  const sciH = (v, d) => { if (!isFinite(v)) return '∞'; if (v === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(v))); return '<bdi dir="ltr">' + (v / Math.pow(10, e)).toFixed(d == null ? 1 : d) + '×10<sup>' + e + '</sup></bdi>'; };
  const L = x => '<bdi dir="ltr">' + x + '</bdi>';
  let MTprev = [], MTcur = [];
  function bisect(f, a, b, n) { let fa = f(a); for (let i = 0; i < (n || 70); i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; }

  // ---------- scaled virtual view (keeps text ≥ 11.5 px on phones) ----------
  // Wide screens: the whole VW×VH scene is fitted. Narrow screens (phones): the scene is cut into rows of
  // rectangular regions [x0,y0,x1,y1] that are stacked so the drawing stays large; scene() is called once per region.
  function view(api, VW, VH, rows) {
    const capEl = api.view.querySelector('.ph-cap');
    if (window.innerWidth <= 820 && rows) api.view.style.height = '72vh';
    const o = { s: 1 };
    o.render = (g, w, h, scene) => {
      g.clearRect(0, 0, w, h); MTprev = MTcur; MTcur = [];
      const ch = capEl && capEl.style.display !== 'none' ? capEl.offsetHeight + 16 : 8, top = 34;
      const avail = Math.max(60, h - ch - top);
      if (!(rows && w < 640)) {
        const s = Math.max(0.2, Math.min(w / VW, avail / VH)); o.s = s;
        g.save(); g.translate((w - VW * s) / 2, top + Math.max(0, (avail - VH * s) / 2) * 0.5); g.scale(s, s); scene(); g.restore(); return;
      }
      const rw = rows.map(r => r.reduce((a, q) => a + q[2] - q[0], 0)), rh = rows.map(r => Math.max.apply(null, r.map(q => q[3] - q[1])));
      const sumH = rh.reduce((a, b) => a + b, 0), s = Math.max(0.2, Math.min(w / Math.max.apply(null, rw), avail / sumH)); o.s = s;
      let y = top + Math.max(0, avail - s * sumH) / 2 * 0.5;
      rows.forEach((r, i) => {
        let x = (w - rw[i] * s) / 2;
        r.forEach(q => { g.save(); g.beginPath(); g.rect(x, y, (q[2] - q[0]) * s, (q[3] - q[1]) * s); g.clip(); g.translate(x - q[0] * s, y - q[1] * s); g.scale(s, s); scene(); g.restore(); x += (q[2] - q[0]) * s; });
        y += rh[i] * s;
      });
    };
    o.t = (g, str, x, y, opt) => { opt = opt || {}; H.text(g, str, x, y, Object.assign({}, opt, { s: Math.max(opt.s || 13, 11.5 / o.s) })); };
    return o;
  }

  // ---------- schematic primitives (virtual units) ----------
  function wire(g, pts, c, lw) { g.save(); g.strokeStyle = c || '#a5b4fc'; g.lineWidth = lw || 3; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
  function dot(g, x, y, c, r) { g.beginPath(); g.arc(x, y, r || 4, 0, 7); g.fillStyle = c || '#a5b4fc'; g.fill(); }
  function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
  function along(p, d) { for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d <= l) { const u = l ? d / l : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u]; } d -= l; } return p[p.length - 1]; }
  // electrons (blue dots) drift opposite to the conventional direction in which pts are listed
  function flow(g, pts, ph, col, sp) { sp = sp || 26; const L = polyLen(pts); let d = ((-ph % sp) + sp) % sp; g.save(); g.shadowColor = col || '#38bdf8'; g.shadowBlur = 6; for (; d < L; d += sp) { const p = along(pts, d); if (MTprev.some(m => Math.hypot(m[0] - p[0], m[1] - p[1]) < 26)) continue; dot(g, p[0], p[1], col || '#38bdf8', 3.8); } g.restore(); }
  function diode(g, x1, y1, x2, y2, on, zener) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1), s = 13, c = Math.cos(a), sn = Math.sin(a);
    wire(g, [[x1, y1], [mx - s * c, my - s * sn]]); wire(g, [[mx + s * c, my + s * sn], [x2, y2]]);
    g.save(); g.translate(mx, my); g.rotate(a);
    if (on) { g.shadowColor = '#4ade80'; g.shadowBlur = 16; }
    g.beginPath(); g.moveTo(-s, -s); g.lineTo(-s, s); g.lineTo(s, 0); g.closePath(); g.fillStyle = on ? '#16a34a' : '#334155'; g.fill();
    g.strokeStyle = on ? '#bbf7d0' : '#cbd5e1'; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); if (zener) { g.moveTo(s - 6, -s - 4); g.lineTo(s, -s); g.lineTo(s, s); g.lineTo(s + 6, s + 4); } else { g.moveTo(s, -s); g.lineTo(s, s); } g.stroke();
    g.restore();
  }
  function resistor(g, x1, y1, x2, y2, c) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), n = 6, zl = Math.min(L * 0.7, 64), s0 = (L - zl) / 2;
    g.save(); g.translate(x1, y1); g.rotate(a); g.strokeStyle = c || '#fbbf24'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(s0, 0);
    for (let i = 0; i < n; i++) g.lineTo(s0 + zl * (i + 0.5) / n, (i % 2 ? 1 : -1) * 9); g.lineTo(s0 + zl, 0); g.lineTo(L, 0); g.stroke();
    g.strokeStyle = '#a5b4fc'; g.beginPath(); g.moveTo(0, 0); g.lineTo(s0, 0); g.moveTo(s0 + zl, 0); g.lineTo(L, 0); g.stroke(); g.restore();
  }
  function capacitor(g, x1, y1, x2, y2, c) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
    g.save(); g.translate(x1, y1); g.rotate(a); g.strokeStyle = '#a5b4fc'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(L / 2 - 6, 0); g.moveTo(L / 2 + 6, 0); g.lineTo(L, 0); g.stroke();
    g.strokeStyle = c || '#67e8f9'; g.lineWidth = 4; g.beginPath(); g.moveTo(L / 2 - 6, -17); g.lineTo(L / 2 - 6, 17); g.moveTo(L / 2 + 6, -17); g.lineTo(L / 2 + 6, 17); g.stroke(); g.restore();
  }
  // long plate (+) near p1 when plusAt1
  function battery(g, V, x1, y1, x2, y2, plusAt1, lab) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), m = L / 2;
    g.save(); g.translate(x1, y1); g.rotate(a); g.strokeStyle = '#a5b4fc'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(m - 6, 0); g.moveTo(m + 6, 0); g.lineTo(L, 0); g.stroke();
    const pL = plusAt1 ? m - 6 : m + 6, pS = plusAt1 ? m + 6 : m - 6;
    g.strokeStyle = '#fde68a'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(pL, -18); g.lineTo(pL, 18); g.moveTo(pS, -10); g.lineTo(pS, 10); g.stroke(); g.restore();
    const nx = -Math.sin(a), ny = Math.cos(a), px = x1 + Math.cos(a) * pL, py = y1 + Math.sin(a) * pL, qx = x1 + Math.cos(a) * pS, qy = y1 + Math.sin(a) * pS;
    V.t(g, '+', px - nx * 26 + Math.cos(a) * (plusAt1 ? -8 : 8), py - ny * 26 + Math.sin(a) * (plusAt1 ? -8 : 8), { s: 16, c: '#f87171' });
    V.t(g, '−', qx - nx * 26 + Math.cos(a) * (plusAt1 ? 8 : -8), qy - ny * 26 + Math.sin(a) * (plusAt1 ? 8 : -8), { s: 16, c: '#60a5fa' });
    if (lab) V.t(g, lab, (x1 + x2) / 2 + nx * 34, (y1 + y2) / 2 + ny * 34, { s: 13, c: '#fde68a', dir: 'ltr' });
  }
  function meter(g, V, x, y, letter, val, col) {
    MTcur.push([x, y]);
    g.beginPath(); g.arc(x, y, 22, 0, 7); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = col || '#facc15'; g.lineWidth = 2.5; g.stroke();
    V.t(g, letter, x, y + 1, { s: 14, c: col || '#facc15', dir: 'ltr' }); if (val != null) V.t(g, val, x, y - 36, { s: 14, c: '#4ade80', dir: 'ltr' });
  }
  function ground(g, x, y) { wire(g, [[x, y], [x, y + 10]]); g.strokeStyle = '#a5b4fc'; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i < 3; i++) { g.moveTo(x - 14 + i * 5, y + 10 + i * 6); g.lineTo(x + 14 - i * 5, y + 10 + i * 6); } g.stroke(); }
  function junction(g, x, y) { dot(g, x, y, '#c7d2fe', 5); }
  function photonW(g, x, y, ang, col, len) {
    g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = col; g.lineWidth = 2.2; g.shadowColor = col; g.shadowBlur = 6; g.beginPath();
    len = len || 14; for (let i = -len; i <= len; i++) { const yy = Math.exp(-i * i / (len * 5)) * 5 * Math.sin(i * 0.9); i === -len ? g.moveTo(i, yy) : g.lineTo(i, yy); } g.stroke(); g.restore();
  }
  function scope(g, V, x, y, w, h, title) {
    H.rr(g, x - 8, y - 8, w + 16, h + 16, 12); g.fillStyle = '#1e293b'; g.fill(); g.fillStyle = '#03140c'; g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(74,222,128,.15)'; g.lineWidth = 1; g.beginPath();
    for (let i = 1; i < 8; i++) { g.moveTo(x + w * i / 8, y); g.lineTo(x + w * i / 8, y + h); } for (let i = 1; i < 8; i++) { g.moveTo(x, y + h * i / 8); g.lineTo(x + w, y + h * i / 8); } g.stroke();
    g.strokeStyle = 'rgba(74,222,128,.35)'; g.beginPath(); g.moveTo(x, y + h / 2); g.lineTo(x + w, y + h / 2); g.stroke();
    if (title) V.t(g, title, x + w / 2, y + h + 22, { s: 13, c: '#86efac' });
  }
  function spark(g, x, y, w, h, fn, col, ph) { // small live waveform icon
    g.save(); g.fillStyle = 'rgba(3,20,12,.85)'; g.fillRect(x, y, w, h); g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
    for (let i = 0; i <= 60; i++) { const u = i / 60, v = fn(u); const yy = y + h / 2 - v * h * 0.42; i ? g.lineTo(x + u * w, yy) : g.moveTo(x, yy); } g.stroke();
    if (ph != null) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + ph * w, y + h / 2 - fn(ph) * h * 0.42, 3, 0, 7); g.fill(); }
    g.restore();
  }

  // =====================================================================================
  // 1) ENERGY BANDS
  // =====================================================================================
  function bands(api, ui, pre) {
    const V = view(api, 1000, 450, [[[30, 0, 690, 450]], [[690, 150, 990, 400]]]);
    const S = { mat: pick(pre.mat, ['cond', 'semi', 'ins'], 'semi'), T: clamp(num(pre.T, 300), 0, 1000), ph: num(pre.ph, 0), bat: pre.bat !== false };
    const MAT = {
      cond: { n: 'موصل (نحاس Cu)', Eg: () => 0, col: 'rgba(245,158,11,.30)' },
      semi: { n: 'شبه موصل (سليكون Si)', Eg: T => 1.17 - 4.73e-4 * T * T / (T + 636), NcNv: 2.8e19 * 1.04e19, mu: 1850, col: 'rgba(96,165,250,.25)' },
      ins: { n: 'عازل (ماس C)', Eg: () => 5.47, NcNv: 1e19 * 1e19, mu: 3800, col: 'rgba(226,232,240,.18)' },
    };
    const Eg = () => MAT[S.mat].Eg(S.T);
    function carriers(mat, T, light) {
      if (mat === 'cond') return 8.5e22; const m = MAT[mat], eg = m.Eg(T);
      let n = T < 1 ? 0 : Math.sqrt(m.NcNv) * Math.pow(T / 300, 1.5) * Math.exp(-eg / (2 * kB * T));
      if (light && S.ph >= eg && S.ph > 0) n += 1e13; return n;
    }
    function rho(mat, T, light) {
      if (mat === 'cond') return 1.68e-8 * Math.max(0.012, 1 + 0.00393 * (T - 293));
      const n = carriers(mat, T, light), mu = MAT[mat].mu * Math.pow(Math.max(T, 50) / 300, -1.5);
      return n > 0 ? 1 / (QE * n * mu) / 100 : Infinity;
    }
    const dispN = n => n <= 1e6 ? 0 : Math.round(clamp((Math.log10(n) - 6) / 12, 0, 1) * 34);
    const COLS = 16, ROWS = 3, BH = 84;
    let sites = [], cb = [], jumps = [], photons = [], fx = [], phT = 0, tAll = 0;
    function geo() {
      const eg = Eg(), sc = 34, gap = S.mat === 'cond' ? -46 : eg * sc, tot = 2 * BH + gap, top = 26 + (392 - tot) / 2;
      return { x0: 100, x1: 530, cbT: top, cbB: top + BH, vbT: top + BH + gap, vbB: top + 2 * BH + gap, sc };
    }
    const sitePos = (k, G) => { const i = k % COLS, j = Math.floor(k / COLS); return [G.x0 + (i + 0.5) * (G.x1 - G.x0) / COLS, G.vbT + (j + 0.5) * BH / ROWS]; };
    function reset() {
      sites = []; for (let k = 0; k < COLS * ROWS; k++) sites.push({ occ: true, busy: false });
      cb = []; jumps = []; photons = []; fx = [];
      if (S.mat === 'cond') { const G = geo(); for (let k = 0; k < 30; k++) cb.push({ x: rnd(G.x0 + 8, G.x1 - 8), y: rnd(G.vbT + 4, G.cbB - 4), photo: false }); }
    }
    function gen(photo, k) {
      const G = geo();
      if (k == null) { const free = []; sites.forEach((s, i) => { if (s.occ && !s.busy) free.push(i); }); if (!free.length) return; k = free[Math.floor(Math.random() * free.length)]; }
      const p = sitePos(k, G); sites[k].occ = false;
      jumps.push({ up: true, k, x0: p[0], y0: p[1], x1: clamp(p[0] + rnd(-40, 40), G.x0 + 8, G.x1 - 8), y1: rnd(G.cbT + 12, G.cbB - 12), t: 0, photo });
      fx.push({ x: p[0], y: p[1], t: 0, c: photo ? '#f0abfc' : '#fb923c' });
    }
    function recomb(e) {
      const G = geo(); const holes = []; sites.forEach((s, i) => { if (!s.occ && !s.busy) holes.push(i); }); if (!holes.length) return;
      if (!e) { const c = cb.filter(x => !x.photo); if (!c.length) return; e = c[Math.floor(Math.random() * c.length)]; }
      cb.splice(cb.indexOf(e), 1); const k = holes[Math.floor(Math.random() * holes.length)], p = sitePos(k, G); sites[k].busy = true;
      jumps.push({ up: false, k, x0: e.x, y0: e.y, x1: p[0], y1: p[1], t: 0 });
    }
    ui.note('حرّك <b>درجة الحرارة</b> وبدّل <b>المادة</b>: لاحظ كيف يقفز الإلكترون من <b>حزمة التكافؤ</b> عبر <b>ثغرة الطاقة المحظورة</b> إلى <b>حزمة التوصيل</b> تاركاً <b>فجوة</b>. أسقط ضوءاً بطاقات مختلفة وقارن hf مع Eg.');
    ui.select('المادة', [['cond', 'موصل (نحاس)'], ['semi', 'شبه موصل (سليكون)'], ['ins', 'عازل (ماس)']], S.mat, k => { S.mat = k; reset(); });
    ui.slider('درجة الحرارة T', 0, 1000, 5, S.T, v => v + ' K', v => S.T = v);
    ui.select('ضوء ساقط (طاقة الفوتون)', [['0', 'بلا ضوء'], ['1.8', '1.8 eV أحمر'], ['3.1', '3.1 eV بنفسجي'], ['6.2', '6.2 eV فوق بنفسجي']], String(S.ph), k => S.ph = +k);
    const r = ui.row(); const bB = ui.button(r, '', '', () => { S.bat = !S.bat; syncB(); }); bB.classList.add('wide');
    const syncB = () => { bB.textContent = S.bat ? '🔋 افصل البطارية (6 V)' : '🔋 صِل البطارية (6 V)'; bB.className = 'ph-btn wide ' + (S.bat ? 'on' : ''); }; syncB();
    const M = ui.meters([['Eg', 'ثغرة الطاقة Eg (eV)'], ['kT', 'kT (eV)'], ['n', 'إلكترونات التوصيل (cm⁻³)'], ['r', 'المقاومة النوعية ρ (Ω·m)'], ['I', 'تيار العينة', true]]);
    const G0 = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> علل: تقل قابلية التوصيل في المعادن بارتفاع درجة حرارتها (لازدياد اهتزاز الذرات فتزداد المقاومة)، بينما تزداد في أشباه الموصلات (لتولد أزواج إلكترون–فجوة بالطاقة الحرارية).');
    const curves = {}; ['cond', 'semi', 'ins'].forEach(m => { curves[m] = []; for (let T = 10; T <= 1000; T += 10) curves[m].push([T, Math.log10(Math.min(1e18, rho(m, T, false)))]); });
    reset();
    const current = () => S.bat ? 6 / (rho(S.mat, S.T, true) * 1e4 + 0.5) : 0;

    function caption() {
      const eg = Eg(), kT = kB * S.T;
      const pe = S.ph > 0 ? (S.mat === 'cond' ? ` الضوء الساقط يمتصه الإلكترون الحر ويتحول إلى حرارة.` : S.ph >= eg ? ` الفوتون (<b>${L('hf = ' + S.ph + ' eV ≥ Eg')}</b>) يُمتص فيرفع إلكتروناً إلى حزمة التوصيل: <b>توصيل ضوئي</b>.` : ` الفوتون (<b>${L('hf = ' + S.ph + ' eV &lt; Eg')}</b>) لا يُمتص فيعبر المادة؛ لذلك العوازل الواسعة الثغرة <b>شفافة</b>.`) : '';
      if (S.mat === 'cond') return `<b>موصل</b>: حزمتا التكافؤ والتوصيل <b>متداخلتان</b> ولا توجد ثغرة محظورة، فالإلكترونات حرة دائماً. رفع T يزيد اهتزاز الذرات فتزداد ρ إلى ${L(sciH(rho('cond', S.T), 2) + ' Ω·m')} و<b>تقل الموصلية</b>.` + pe;
      if (S.T < 1) return `عند <b>0 K</b> حزمة التكافؤ مملوءة تماماً وحزمة التوصيل فارغة، فالمادة <b>عازلة</b> تماماً.` + pe;
      if (S.mat === 'ins') return `<b>عازل</b>: الثغرة واسعة (${L('Eg = ' + eg.toFixed(2) + ' eV')}) وهي أكبر من ${L('kT = ' + kT.toFixed(3) + ' eV')} بـ ${(eg / kT).toFixed(0)} مرة، فاحتمال القفز ∝ e<sup>−Eg/2kT</sup> ضئيل جداً، فبلا ضوء لا يمر تيار يُذكر.` + pe;
      return `<b>شبه موصل</b>: الثغرة ${L('Eg = ' + eg.toFixed(2) + ' eV')} ضيقة، فبعض الإلكترونات تكتسب طاقة حرارية كافية فتقفز إلى حزمة التوصيل تاركة <b>فجوات</b>. التركيز n ∝ e<sup>−Eg/2kT</sup> يزداد بسرعة مع T، لذلك <b>تقل ρ</b> بارتفاع الحرارة.` + pe;
    }
    return {
      step(dt) {
        tAll += dt; const G = geo(), eg = Eg();
        if (S.mat !== 'cond') {
          const target = dispN(carriers(S.mat, S.T, false));
          const nTh = cb.filter(e => !e.photo).length + jumps.filter(j => j.up && !j.photo).length;
          let pg = (Math.max(0, target - nTh) * 1.5 + 0.15 * target) * dt; while (pg > 0) { if (Math.random() < Math.min(1, pg)) gen(false); pg -= 1; }
          let pr = (Math.max(0, nTh - target) * 1.5 + 0.15 * target) * dt; while (pr > 0) { if (Math.random() < Math.min(1, pr)) recomb(); pr -= 1; }
          for (const e of cb.slice()) if (e.photo) { e.life -= dt; if (e.life < 0) recomb(e); }
        }
        // photons
        if (S.ph > 0) { phT += dt; if (phT > 0.45) { phT = 0; const k = Math.floor(Math.random() * COLS) + COLS * Math.floor(Math.random() * ROWS), p = sitePos(k, G); photons.push({ k, x0: p[0] - 150, y0: G.cbT - 34, x1: p[0], y1: p[1], t: 0 }); } }
        for (let i = photons.length - 1; i >= 0; i--) {
          const p = photons[i]; p.t += dt / 0.9;
          if (p.t >= 1 && !p.done) {
            p.done = true;
            if (S.mat === 'cond') { fx.push({ x: p.x1, y: p.y1, t: 0, c: '#fb923c' }); photons.splice(i, 1); }
            else if (S.ph >= eg && sites[p.k].occ && !sites[p.k].busy) { gen(true, p.k); photons.splice(i, 1); }
            else if (S.ph >= eg) photons.splice(i, 1);
          } else if (p.t > 1.6) photons.splice(i, 1);
        }
        for (let i = jumps.length - 1; i >= 0; i--) {
          const j = jumps[i]; j.t += dt / 0.55;
          if (j.t >= 1) { jumps.splice(i, 1); if (j.up) cb.push({ x: j.x1, y: j.y1, photo: j.photo, life: rnd(2, 4) }); else { sites[j.k].occ = true; sites[j.k].busy = false; fx.push({ x: j.x1, y: j.y1, t: 0, c: '#facc15' }); } }
        }
        // motion: thermal jitter + drift in the applied field (+ terminal on the left)
        const vth = 20 + Math.sqrt(S.T) * 2.2;
        const vd = !S.bat ? 0 : S.mat === 'cond' ? clamp(70 * Math.pow(rho('cond', 300) / rho('cond', S.T), 0.6), 15, 160) : 45;
        const yA = S.mat === 'cond' ? G.vbT + 4 : G.cbT + 8, yB = G.cbB - 6;
        for (const e of cb) {
          e.x += (-vd + rnd(-1, 1) * vth) * dt; e.y += rnd(-1, 1) * vth * dt;
          if (e.x < G.x0 + 4) e.x = G.x1 - 6; if (e.x > G.x1 - 4) e.x = G.x0 + 6; e.y = clamp(e.y, yA, yB);
        }
        // holes hop: a neighbouring valence electron jumps into the hole (hole moves toward − terminal on the right)
        if (S.mat !== 'cond') for (let k = 0; k < sites.length; k++) {
          if (sites[k].occ || sites[k].busy) continue;
          const rate = (S.bat ? 2.2 : 0) + 0.4;
          if (Math.random() < rate * dt) {
            const i = k % COLS, row = Math.floor(k / COLS); let ni = S.bat ? (Math.random() < 0.85 ? i + 1 : i - 1) : i + (Math.random() < 0.5 ? 1 : -1);
            if (ni >= COLS) ni = 0; if (ni < 0) ni = COLS - 1; const nk = row * COLS + ni;
            if (sites[nk].occ && !sites[nk].busy) { sites[nk].occ = false; sites[k].occ = true; k++; }
          }
        }
        for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > 0.6) fx.splice(i, 1); }
      },
      draw(g, w, h) {
        const G = geo(), eg = Eg(), t = V.t; V.render(g, w, h, () => {
        // energy axis
        H.arrow(g, 62, G.vbB + 6, 62, G.cbT - 18, '#94a3b8', 2.5, 10); t(g, 'الطاقة E', 62, G.cbT - 30, { s: 13, c: '#cbd5e1' });
        // bands
        g.fillStyle = MAT[S.mat].col; g.strokeStyle = '#94a3b8'; g.lineWidth = 2;
        g.fillRect(G.x0, G.cbT, G.x1 - G.x0, BH); g.strokeRect(G.x0, G.cbT, G.x1 - G.x0, BH);
        g.fillStyle = 'rgba(56,189,248,.16)'; g.fillRect(G.x0, G.vbT, G.x1 - G.x0, BH); g.strokeRect(G.x0, G.vbT, G.x1 - G.x0, BH);
        t(g, 'حزمة التوصيل', G.x1, G.cbT - 12, { s: 13, a: 'right', c: '#e2e8f0' });
        t(g, 'حزمة التكافؤ', G.x1, G.vbB + 14, { s: 13, a: 'right', c: '#e2e8f0' });
        if (S.mat === 'cond') {
          g.fillStyle = 'rgba(250,204,21,.12)'; g.fillRect(G.x0, G.vbT, G.x1 - G.x0, G.cbB - G.vbT);
          t(g, 'تداخل الحزمتين (لا ثغرة)', G.x1 + 12, (G.vbT + G.cbB) / 2, { s: 13, c: '#fde68a', a: 'left' });
        } else {
          g.save(); g.setLineDash([6, 5]); g.strokeStyle = 'rgba(248,113,113,.5)'; g.beginPath(); g.moveTo(G.x0, G.cbB); g.lineTo(G.x1, G.cbB); g.moveTo(G.x0, G.vbT); g.lineTo(G.x1, G.vbT); g.stroke(); g.restore();
          H.arrow(g, 562, G.vbT, 562, G.cbB + 2, '#fca5a5', 2, 7); H.arrow(g, 562, G.cbB, 562, G.vbT - 2, '#fca5a5', 2, 7);
          t(g, `Eg = ${eg.toFixed(2)} eV`, 574, (G.cbB + G.vbT) / 2, { s: 14, a: 'left', c: '#fca5a5', dir: 'ltr' });
          if (G.vbT - G.cbB > 60) t(g, 'ثغرة الطاقة المحظورة', (G.x0 + G.x1) / 2, (G.cbB + G.vbT) / 2, { s: 13, c: '#fca5a5' });
          // kT bar (thermal energy scale) next to the gap
          const kh = Math.max(1.5, kB * S.T * G.sc); g.fillStyle = '#fb923c'; g.fillRect(G.x1 + 10, G.vbT - kh, 8, kh);
          t(g, 'kT', G.x1 + 14, G.vbT - kh - 10, { s: 12, c: '#fb923c', dir: 'ltr' });
        }
        // valence electrons and holes
        sites.forEach((s, k) => { const p = sitePos(k, G); if (s.occ) dot(g, p[0], p[1], '#0ea5e9', 5); else { g.beginPath(); g.arc(p[0], p[1], 6, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 2.2; g.stroke(); H.text(g, '+', p[0], p[1] - 0.5, { s: 10, c: '#fca5a5' }); } });
        // conduction electrons
        g.save(); g.shadowColor = '#7dd3fc'; g.shadowBlur = 10; for (const e of cb) { dot(g, e.x, e.y, e.photo ? '#e879f9' : '#7dd3fc', 5.5); } g.restore();
        for (const j of jumps) {
          const u = j.t, x = j.x0 + (j.x1 - j.x0) * u, y = j.y0 + (j.y1 - j.y0) * u;
          g.save(); g.setLineDash([3, 4]); g.strokeStyle = j.up ? 'rgba(251,146,60,.8)' : 'rgba(250,204,21,.8)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(j.x0, j.y0); g.lineTo(x, y); g.stroke(); g.restore();
          dot(g, x, y, '#7dd3fc', 5.5);
        }
        for (const f of fx) { g.beginPath(); g.arc(f.x, f.y, 4 + f.t * 26, 0, 7); g.strokeStyle = f.c; g.globalAlpha = Math.max(0, 1 - f.t / 0.6); g.lineWidth = 2; g.stroke(); g.globalAlpha = 1; }
        const pc = S.ph > 0 ? H.wlColor(1240 / S.ph) : '#fff';
        for (const p of photons) { const u = p.t, x = p.x0 + (p.x1 - p.x0) * u, y = p.y0 + (p.y1 - p.y0) * u; photonW(g, x, y, Math.atan2(p.y1 - p.y0, p.x1 - p.x0), pc); }
        if (S.bat) { t(g, '+', G.x0 - 18, (G.cbT + G.vbB) / 2, { s: 20, c: '#f87171' }); t(g, '−', G.x1 + 18, G.vbB - 10, { s: 20, c: '#60a5fa' }); }
        // sample + battery + ammeter
        const I = current(), sx0 = 725, sx1 = 965, sy = 180;
        H.rr(g, sx0, sy, sx1 - sx0, 50, 8); g.fillStyle = S.mat === 'cond' ? '#b45309' : S.mat === 'semi' ? '#1e3a8a' : '#cbd5e1'; g.globalAlpha = .8; g.fill(); g.globalAlpha = 1;
        t(g, MAT[S.mat].n, (sx0 + sx1) / 2, sy + 25, { s: 14, c: S.mat === 'ins' ? '#0f172a' : '#fff' });
        t(g, 'عينة: الطول 1 cm ، المقطع 1 mm²', (sx0 + sx1) / 2, sy - 18, { s: 12, c: '#aab6e8' });
        wire(g, [[sx0, sy + 25], [sx0 - 20, sy + 25], [sx0 - 20, 330], [770, 330]]); wire(g, [[790, 330], [870, 330]]); wire(g, [[910, 330], [sx1 + 20, 330], [sx1 + 20, sy + 25], [sx1, sy + 25]]);
        if (S.bat) battery(g, V, 770, 330, 790, 330, true, '6 V'); else { wire(g, [[770, 330], [790, 330]], '#334155'); t(g, 'مفصولة', 780, 364, { s: 12, c: '#94a3b8' }); }
        meter(g, V, 890, 330, 'A', null);
        t(g, si(I, 'A'), 890, 380, { s: 15, c: I > 1e-9 ? '#4ade80' : '#94a3b8', dir: 'ltr' });
        if (I > 1e-12) { const sp = clamp(Math.log10(I / 1e-12) * 6, 0, 80); flow(g, [[770, 330], [sx0 - 20, 330], [sx0 - 20, sy + 25], [sx0, sy + 25]], tAll * sp, '#38bdf8', 30), flow(g, [[sx1, sy + 25], [sx1 + 20, sy + 25], [sx1 + 20, 330], [910, 330]], tAll * sp, '#38bdf8', 30); }
        });
        // meters
        M.Eg.textContent = S.mat === 'cond' ? '0 (تداخل)' : eg.toFixed(3); M.kT.textContent = (kB * S.T).toFixed(4);
        M.n.innerHTML = sciH(carriers(S.mat, S.T, true), 1); const rr = rho(S.mat, S.T, true); M.r.innerHTML = rr > 1e18 ? '&gt; 10<sup>18</sup>' : sciH(rr, 2); M.I.textContent = S.bat ? si(current(), 'A') : 'البطارية مفصولة';
        api.cap(caption());
        const P = H.plot(G0, { x0: 0, x1: 1000, y0: -10, y1: 18, xl: 'T (K)', yl: 'log ρ (Ω·m)', xt: [200, 400, 600, 800] });
        const CC = { cond: '#f59e0b', semi: '#60a5fa', ins: '#e5e7eb' };
        for (const m in curves) { P.g.strokeStyle = CC[m]; P.g.lineWidth = m === S.mat ? 3 : 1.2; P.g.globalAlpha = m === S.mat ? 1 : .45; P.g.beginPath(); curves[m].forEach(([x, y], i) => i ? P.g.lineTo(P.X(x), P.Y(clamp(y, -10, 18))) : P.g.moveTo(P.X(x), P.Y(clamp(y, -10, 18)))); P.g.stroke(); }
        P.g.globalAlpha = 1; P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.T), P.Y(clamp(Math.log10(Math.min(1e18, rr)), -10, 18)), 5, 0, 7); P.g.fill();
        H.text(P.g, 'عازل', P.X(330), P.Y(13.5), { s: 11, c: '#e5e7eb' }); H.text(P.g, 'شبه موصل', P.X(520), P.Y(4.5), { s: 11, c: '#60a5fa' }); H.text(P.g, 'موصل', P.X(500), P.Y(-6), { s: 11, c: '#f59e0b' });
      },
    };
  }

  // =====================================================================================
  // 2) RECTIFIERS
  // =====================================================================================
  function rect(api, ui, pre) {
    const V = view(api, 1000, 450, [[[0, 70, 580, 440]], [[580, 30, 1000, 350]]]);
    const S = { type: pick(pre.type, ['half', 'full', 'bridge'], 'half'), f: clamp(num(pre.f, 50), 10, 200), Vp: clamp(num(pre.Vp, 12), 3, 24), C: num(pre.C, 0), RL: clamp(num(pre.RL, 1000), 100, 5000) };
    const VD = 0.7, RW = 1.5, N = 600, WIN = 0.04, SLOW = 0.016;
    let wave = null, tSim = 0, phF = 0, phL = 0;
    function solve() { // steady-state over one period
      const T = 1 / S.f, C = S.C * 1e-6, sub = 8, dt = T / N / sub;
      const va = vs => S.type === 'half' ? vs - VD : S.type === 'full' ? Math.abs(vs) - VD : Math.abs(vs) - 2 * VD;
      let vo = C > 0 ? S.Vp - 2 * VD : 0; const out = { vo: new Float64Array(N), vs: new Float64Array(N), id: new Float64Array(N) };
      const nPer = C > 0 ? Math.min(60, Math.ceil(5 * S.RL * C * S.f) + 3) : 1;
      for (let p = 0; p < nPer; p++) for (let i = 0; i < N; i++) {
        let idAcc = 0, vs = 0;
        for (let k = 0; k < sub; k++) {
          const tt = (i * sub + k) * dt; vs = S.Vp * Math.sin(2 * Math.PI * S.f * tt); const a = va(vs);
          if (C > 0) { const id = Math.max(0, (a - vo) / RW); vo += (id - vo / S.RL) / C * dt; idAcc += id; }
          else { vo = Math.max(0, a) * S.RL / (S.RL + RW); idAcc += vo / S.RL; }
        }
        if (p === nPer - 1) { out.vo[i] = vo; out.vs[i] = S.Vp * Math.sin(2 * Math.PI * i / N); out.id[i] = idAcc / sub; }
      }
      let mx = -1e9, mn = 1e9, avg = 0, ip = 0; for (let i = 0; i < N; i++) { mx = Math.max(mx, out.vo[i]); mn = Math.min(mn, out.vo[i]); avg += out.vo[i] / N; ip = Math.max(ip, out.id[i]); }
      out.max = mx; out.min = mn; out.avg = avg; out.ipk = ip; wave = out;
    }
    const at = (arr, t) => arr[Math.floor((((t * S.f) % 1) + 1) % 1 * N) % N];
    ui.note('المحولة تخفض فولطية المصدر المتناوب، والثنائي يمرر التيار في <b>نصف الموجة</b> الذي يجعله منحازاً <b>أمامياً</b> فقط. أضف <b>متسعة</b> لتنعيم الخرج، ولاحظ شكل الموجة على <b>راسم الإشارة</b>.');
    ui.select('نوع المقوِّم', [['half', 'نصف موجة (ثنائي واحد)'], ['full', 'موجة كاملة (محولة بنقطة وسطية)'], ['bridge', 'موجة كاملة قنطرية (4 ثنائيات)']], S.type, k => { S.type = k; solve(); });
    ui.slider('تردد المصدر f', 10, 200, 5, S.f, v => v + ' Hz', v => { S.f = v; solve(); });
    ui.slider('ذروة فولطية الملف الثانوي Vp', 3, 24, 0.5, S.Vp, v => v.toFixed(1) + ' V', v => { S.Vp = v; solve(); });
    ui.select('متسعة المرشِّح C', [['0', 'بلا متسعة'], ['47', '47 µF'], ['100', '100 µF'], ['470', '470 µF'], ['1000', '1000 µF']], String(S.C), k => { S.C = +k; solve(); });
    ui.slider('مقاومة الحمل RL', 100, 5000, 50, S.RL, v => v + ' Ω', v => { S.RL = v; solve(); });
    const M = ui.meters([['Vdc', 'متوسط فولطية الخرج (V)'], ['rip', 'التموج قمة–قمة (V)'], ['fo', 'تردد نبضات الخرج (Hz)'], ['IL', 'متوسط تيار الحمل (mA)'], ['ip', 'ذروة تيار الثنائي (mA)'], ['on', 'الثنائي الموصل الآن']]);
    const G0 = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> ما الفائدة العملية من الثنائي المعدل للتيار؟ ← يعدّل التيار المتناوب إلى تيار باتجاه واحد؛ لأن أحد نصفي الموجة يجعل انحيازه أمامياً فيمر التيار، والنصف الآخر يجعله عكسياً فلا يمر.');
    solve();
    function caption(pos, cond) {
      const nm = S.type === 'half' ? 'نصف موجة' : S.type === 'full' ? 'موجة كاملة' : 'موجة كاملة قنطري';
      let s = '';
      if (S.type === 'half') s = pos ? 'النصف <b>الموجب</b>: الطرف العلوي للملف موجب، فالثنائي <b>منحاز أمامياً</b> ويمر التيار في الحمل.' : 'النصف <b>السالب</b>: الثنائي <b>منحاز عكسياً</b> فلا يمر تيار، والخرج صفر (يُفقد نصف الموجة).';
      else if (S.type === 'full') s = pos ? 'النصف الموجب: <b>D1</b> أمامي و D2 عكسي.' : 'النصف السالب: <b>D2</b> أمامي و D1 عكسي.';
      else s = pos ? 'النصف الموجب: يوصل <b>D1 و D4</b> معاً.' : 'النصف السالب: يوصل <b>D2 و D3</b> معاً.';
      if (S.type !== 'half') s += ' في الحالتين يمر التيار في الحمل <b>بالاتجاه نفسه</b>، فيُستفاد من نصفي الموجة.';
      if (S.C > 0) s += ` المتسعة تُشحن عند القمم وتُفرَّغ في الحمل بين النبضات، فيصبح الخرج شبه مستمر بتموج ${L((wave.max - wave.min).toFixed(2) + ' V')}، والتموج يتناسب مع ${L('1/(f·RL·C)')}.`;
      else if (!cond && S.type !== 'half') s += ' (قرب الصفر لا يوصل أي ثنائي لأن الفولطية أقل من 0.7 V.)';
      return `<b>مقوِّم ${nm}</b>: ` + s;
    }
    return {
      step(dt) { tSim += dt * SLOW; const id = at(wave.id, tSim), il = at(wave.vo, tSim) / S.RL; phF += dt * clamp(id * 1000 * 5, 0, 220); phL += dt * clamp(il * 1000 * 5, 0, 220); },
      draw(g, w, h) {
        const t = V.t, tt = tSim;
        const vs = S.Vp * Math.sin(2 * Math.PI * ((tt * S.f) % 1)), id = at(wave.id, tt), vo = at(wave.vo, tt), pos = vs >= 0, cond = id > 1e-4;
        V.render(g, w, h, () => {
        // mains + transformer
        g.beginPath(); g.arc(36, 200, 20, 0, 7); g.strokeStyle = '#fde68a'; g.lineWidth = 2.5; g.stroke(); g.beginPath(); for (let i = 0; i <= 20; i++) { const x = 26 + i, y = 200 - 7 * Math.sin(i / 20 * 2 * Math.PI); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
        t(g, 'مصدر متناوب', 66, 318, { s: 12, c: '#fde68a' });
        wire(g, [[36, 180], [36, 110], [82, 110], [82, 126]]); wire(g, [[36, 220], [36, 290], [82, 290], [82, 274]]);
        g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 6; k++) g.arc(82, 138 + k * 25, 12, -Math.PI / 2, Math.PI / 2, true); g.stroke();
        g.strokeStyle = '#94a3b8'; g.lineWidth = 3; g.beginPath(); g.moveTo(104, 112); g.lineTo(104, 288); g.moveTo(112, 112); g.lineTo(112, 288); g.stroke();
        g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 6; k++) g.arc(134, 138 + k * 25, 12, -Math.PI / 2, Math.PI / 2); g.stroke();
        wire(g, [[134, 126], [134, 110], [150, 110]]); wire(g, [[134, 274], [134, 290], [150, 290]]);
        t(g, 'محولة', 108, 92, { s: 12, c: '#cbd5e1' });
        t(g, pos ? '+' : '−', 152, 94, { s: 18, c: pos ? '#f87171' : '#60a5fa' }); t(g, pos ? '−' : '+', 152, 308, { s: 18, c: pos ? '#60a5fa' : '#f87171' });
        // output stage common: + rail y=110, − rail y=330, C at x=440, RL at x=520
        let xp = 330, xm = 330;
        const blue = '#38bdf8', D = [];
        if (S.type === 'half') {
          diode(g, 160, 110, 300, 110, cond); wire(g, [[300, 110], [330, 110]]); t(g, 'D', 230, 84, { s: 14, c: '#86efac', dir: 'ltr' });
          wire(g, [[150, 290], [150, 330], [330, 330]]); xm = 150;
          if (cond) flow(g, [[150, 110], [330, 110]], phF, blue), flow(g, [[330, 330], [150, 330], [150, 290]], phF, blue);
        } else if (S.type === 'full') {
          const d1 = cond && pos, d2 = cond && !pos;
          diode(g, 160, 110, 280, 110, d1); wire(g, [[280, 110], [330, 110]]); t(g, 'D1', 220, 84, { s: 14, c: '#86efac', dir: 'ltr' });
          diode(g, 160, 290, 280, 290, d2); wire(g, [[280, 290], [300, 290], [300, 110]]); junction(g, 300, 110); t(g, 'D2', 220, 266, { s: 14, c: '#86efac', dir: 'ltr' });
          // centre tap → − rail, hopping over the D2 riser
          wire(g, [[134, 200], [292, 200]]); g.strokeStyle = '#a5b4fc'; g.lineWidth = 3; g.beginPath(); g.arc(300, 200, 8, Math.PI, 0); g.stroke(); wire(g, [[308, 200], [380, 200], [380, 330]]); xm = 380;
          t(g, 'نقطة وسطية', 200, 186, { s: 12, c: '#cbd5e1' });
          if (d1) flow(g, [[150, 110], [330, 110]], phF, blue); if (d2) flow(g, [[150, 290], [300, 290], [300, 110], [330, 110]], phF, blue);
          if (cond) flow(g, [[380, 330], [380, 200], [134, 200]], phF, blue);
        } else {
          const A = [210, 220], P = [290, 140], B = [370, 220], Nn = [290, 300], a = cond && pos, b = cond && !pos;
          wire(g, [[150, 110], [180, 110], [180, 220], A]); junction(g, A[0], A[1]);
          diode(g, A[0], A[1], P[0], P[1], a); diode(g, B[0], B[1], P[0], P[1], b); diode(g, Nn[0], Nn[1], A[0], A[1], b); diode(g, Nn[0], Nn[1], B[0], B[1], a);
          t(g, 'D1', 228, 168, { s: 13, c: '#86efac', dir: 'ltr' }); t(g, 'D2', 352, 168, { s: 13, c: '#86efac', dir: 'ltr' }); t(g, 'D3', 228, 274, { s: 13, c: '#86efac', dir: 'ltr' }); t(g, 'D4', 352, 274, { s: 13, c: '#86efac', dir: 'ltr' });
          wire(g, [P, [290, 110], [330, 110]]); wire(g, [Nn, [290, 330], [330, 330]]); xm = 290;
          wire(g, [B, [410, 220], [410, 322]]); g.strokeStyle = '#a5b4fc'; g.lineWidth = 3; g.beginPath(); g.arc(410, 330, 8, -Math.PI / 2, Math.PI / 2); g.stroke(); wire(g, [[410, 338], [410, 370], [150, 370], [150, 290]]);
          [A, P, B, Nn].forEach(p => junction(g, p[0], p[1]));
          if (a) { flow(g, [[150, 110], [180, 110], [180, 220], A, P, [290, 110], [330, 110]], phF, blue); flow(g, [[330, 330], [290, 330], Nn, B, [410, 220], [410, 370], [150, 370], [150, 290]], phF, blue); }
          if (b) { flow(g, [[150, 290], [150, 370], [410, 370], [410, 220], B, P, [290, 110], [330, 110]], phF, blue); flow(g, [[330, 330], [290, 330], Nn, A, [180, 220], [180, 110], [150, 110]], phF, blue); }
        }
        wire(g, [[330, 110], [560, 110]]); wire(g, [[xm, 330], [560, 330]]);
        if (S.C > 0) { wire(g, [[440, 110], [440, 190]]); capacitor(g, 440, 190, 440, 250); wire(g, [[440, 250], [440, 330]]); junction(g, 440, 110); junction(g, 440, 330); t(g, S.C + ' µF', 418, 220, { s: 13, c: '#67e8f9', dir: 'ltr', a: 'right' }); }
        resistor(g, 530, 110, 530, 330); junction(g, 530, 110); junction(g, 530, 330); t(g, 'RL', 504, 220, { s: 14, c: '#fbbf24', dir: 'ltr' });
        flow(g, [[330, 110], [530, 110], [530, 330], [xm, 330]], phL, '#38bdf8');
        t(g, '+', 560, 96, { s: 17, c: '#f87171' }); t(g, '−', 560, 346, { s: 17, c: '#60a5fa' });
        // oscilloscope: fixed 5 ms/div, auto V/div
        const ox = 600, oy = 50, ow = 380, oh = 260; scope(g, V, ox, oy, ow, oh, 'راسم الإشارة: 5 ms/div');
        wire(g, [[560, 110], [585, 110], [585, oy + oh / 2 - 10], [ox, oy + oh / 2 - 10]], '#64748b', 2); wire(g, [[560, 330], [585, 330], [585, oy + oh / 2 + 10], [ox, oy + oh / 2 + 10]], '#64748b', 2);
        const vdiv = [1, 2, 5, 10].find(d => d * 4 >= S.Vp * 1.05) || 10, Y = v => oy + oh / 2 - v / (vdiv * 4) * oh / 2;
        const beam = (tt % WIN) / WIN;
        const trace = (fn, col, lw) => { g.save(); g.lineWidth = lw; g.strokeStyle = col; for (let pass = 0; pass < 2; pass++) { g.globalAlpha = pass ? 1 : 0.28; g.beginPath(); const a0 = pass ? 0 : beam, a1 = pass ? beam : 1; for (let i = 0; i <= 200; i++) { const u = a0 + (a1 - a0) * i / 200, tw = tt - (beam - u) * WIN - (pass ? 0 : WIN); const yv = Y(fn(tw)); i ? g.lineTo(ox + u * ow, yv) : g.moveTo(ox + u * ow, yv); } g.stroke(); } g.restore(); };
        trace(x => S.type === 'full' ? S.Vp * Math.sin(2 * Math.PI * ((x * S.f) % 1)) : S.Vp * Math.sin(2 * Math.PI * ((x * S.f) % 1)), '#facc15', 1.6);
        trace(x => at(wave.vo, x), '#4ade80', 3);
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ox + beam * ow, Y(vo), 4, 0, 7); g.fill();
        t(g, `${vdiv} V/div`, ox + 6, oy + 14, { s: 12, a: 'left', c: '#86efac', dir: 'ltr' });
        t(g, 'الداخل', ox + ow - 8, oy + 14, { s: 12, a: 'right', c: '#facc15' }); t(g, 'الخارج', ox + ow - 8, oy + 32, { s: 12, a: 'right', c: '#4ade80' });
        t(g, `vs = ${vs.toFixed(1)} V   vout = ${vo.toFixed(2)} V`, 300, 420, { s: 15, c: '#e2e8f0', dir: 'ltr' });
        });
        const fo = S.type === 'half' ? S.f : 2 * S.f, onTxt = !cond ? 'لا يوجد' : S.type === 'half' ? 'D' : S.type === 'full' ? (pos ? 'D1' : 'D2') : (pos ? 'D1 + D4' : 'D2 + D3');
        M.Vdc.textContent = wave.avg.toFixed(2); M.rip.textContent = (wave.max - wave.min).toFixed(2); M.fo.textContent = fo; M.IL.textContent = (wave.avg / S.RL * 1000).toFixed(2); M.ip.textContent = (wave.ipk * 1000).toFixed(1); M.on.textContent = onTxt;
        api.cap(caption(pos, cond));
        const T = 1 / S.f, ymax = Math.max(5, wave.ipk * 1000 * 1.15);
        const P = H.plot(G0, { x0: 0, x1: 2 * T * 1000, y0: 0, y1: ymax, xl: 't (ms)', yl: 'I diode (mA)' });
        const both = S.type !== 'half';
        for (const half of both ? [0, 1] : [0]) {
          P.g.strokeStyle = half ? '#f472b6' : '#4ade80'; P.g.lineWidth = 2; P.g.beginPath();
          for (let i = 0; i <= 2 * N; i++) { const tm = i / N * T, ph = (i % N) / N, mine = both ? ((ph < 0.5) === !half) : true; const v = mine ? wave.id[i % N] * 1000 : 0; i ? P.g.lineTo(P.X(tm * 1000), P.Y(v)) : P.g.moveTo(P.X(0), P.Y(v)); }
          P.g.stroke();
        }
        const cur = ((tt % (2 * T)) + 2 * T) % (2 * T); P.g.strokeStyle = 'rgba(255,255,255,.6)'; P.g.beginPath(); P.g.moveTo(P.X(cur * 1000), P.Y(0)); P.g.lineTo(P.X(cur * 1000), P.Y(ymax)); P.g.stroke();
        H.text(P.g, both ? (S.type === 'full' ? 'D1' : 'D1,D4') : 'D', P.X(T * 250), P.Y(ymax * 0.9), { s: 11, c: '#4ade80', dir: 'ltr' }); if (both) H.text(P.g, S.type === 'full' ? 'D2' : 'D2,D3', P.X(T * 750), P.Y(ymax * 0.9), { s: 11, c: '#f472b6', dir: 'ltr' });
      },
    };
  }

  // =====================================================================================
  // 3) LED
  // =====================================================================================
  function led(api, ui, pre) {
    const V = view(api, 1000, 450, [[[220, 10, 800, 440]], [[20, 20, 240, 170]]]);
    const COL = { red: { n: 'أحمر (GaAsP)', Eg: 1.91 }, green: { n: 'أخضر (GaP:N)', Eg: 2.25 }, blue: { n: 'أزرق (InGaN)', Eg: 2.76 } };
    const S = { V: clamp(num(pre.V, 3.5), -3, 6), color: pick(pre.color, ['red', 'green', 'blue'], 'red'), R: clamp(num(pre.R, 150), 47, 1000) };
    const NID = 2, RS = 4, ETA = 0.25;
    const Is = c => 0.01 / Math.exp((COL[c].Eg + 0.1) / (NID * VT));
    const vd = (I, c) => NID * VT * Math.log(I / Is(c) + 1);
    function op(c, Vs) { if (Vs <= 0) return { I: 0, Vd: Vs }; const I = bisect(I => Vs - I * (S.R + RS) - vd(I, c), 0, Vs / S.R); return { I, Vd: vd(I, c) }; }
    let st = op(S.color, S.V), el = [], ho = [], ph = [], fx = [], acc = 0, tA = 0;
    const bg = []; for (let i = 0; i < 26; i++) bg.push({ x: rnd(0.04, 0.46), y: rnd(0.08, 0.92), q: 1 }, { x: rnd(0.54, 0.96), y: rnd(0.08, 0.92), q: -1 });
    ui.note('الثنائي الباعث للضوء يُربط <b>بانحياز أمامي</b>: الإلكترونات من n والفجوات من p تلتقي عند الملتقى و<b>تتحد</b>؛ فيسقط الإلكترون من حزمة التوصيل إلى حزمة التكافؤ ويحرر فوتوناً طاقته <b>hf ≈ Eg</b>.');
    ui.select('لون الثنائي (مادته)', [['red', 'أحمر – GaAsP'], ['green', 'أخضر – GaP'], ['blue', 'أزرق – InGaN']], S.color, k => { S.color = k; });
    const sV = ui.slider('فولطية البطارية (+ على p)', -3, 6, 0.05, S.V, v => (v > 0 ? '+' : '') + v.toFixed(2) + ' V', v => { S.V = v; });
    ui.slider('المقاومة المحددة للتيار R', 47, 1000, 1, S.R, v => v + ' Ω', v => { S.R = v; });
    const M = ui.meters([['I', 'التيار الأمامي (mA)'], ['Vd', 'فولطية الثنائي (V)'], ['E', 'طاقة الفوتون hf (eV)'], ['L', 'الطول الموجي λ (nm)'], ['N', 'فوتونات / ثانية'], ['P', 'القدرة الضوئية (mW)']]);
    const G0 = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> على ماذا يعتمد لون الضوء المنبعث؟ ← على <b>نوع المادة</b> (ثغرة الطاقة). وشدة الضوء؟ ← على <b>التيار الأمامي</b> (علاقة طردية). لاحظ أن الأزرق يحتاج فولطية أعلى لأن Eg أكبر.');
    const curve = c => { const a = []; for (let v = 0; v <= 3.6; v += 0.02) { const I = Is(c) * (Math.exp(v / (NID * VT)) - 1); a.push([v, I * 1000]); } return a; };
    function caption() {
      const c = COL[S.color], I = st.I * 1000;
      if (S.V < 0) return `<b>انحياز عكسي</b>: القطب الموجب على n يبعد الإلكترونات والفجوات عن الملتقى، فتتسع منطقة الاستنزاف و<b>لا يمر تيار ولا يحدث اتحاد</b>: الثنائي لا يضيء.`;
      if (I < 0.05) return `الفولطية (${S.V.toFixed(2)} V) لم تتجاوز حاجز الجهد بعد؛ للثنائي ${c.n} يلزم نحو <b>${c.Eg.toFixed(1)} V</b> (≈ Eg/e) لكي يمر تيار ملحوظ. `;
      return `<b>انحياز أمامي</b>: يمر ${I.toFixed(1)} mA، فتعبر الإلكترونات من n والفجوات من p إلى الملتقى و<b>تتحد</b>. كل اتحاد يحرر فوتوناً طاقته ${L('hf = Eg = ' + c.Eg + ' eV')} وطوله الموجي ${L('λ = 1240/E = ' + (1240 / c.Eg).toFixed(0) + ' nm')}. زيادة التيار تزيد <b>عدد</b> الفوتونات (الشدة) لا لونها.`;
    }
    return {
      step(dt) {
        tA += dt; st = op(S.color, S.V); const I = st.I * 1000;
        acc += dt * clamp(I * 2.2, 0, 60);
        while (acc > 1) { acc--; el.push({ x: 0.97, y: rnd(0.12, 0.88) }); ho.push({ x: 0.03, y: rnd(0.12, 0.88) }); }
        const v = 0.35;
        for (let i = el.length - 1; i >= 0; i--) { const e = el[i]; e.x -= v * dt; e.y += rnd(-1, 1) * 0.15 * dt; if (e.x < 0.51 + rnd(0, 0.04)) { el.splice(i, 1); fx.push({ x: 0.5, y: e.y, t: 0 }); const a = -Math.PI / 2 + rnd(-1.1, 1.1); ph.push({ x: 0.5, y: e.y, a, d: 0 }); } }
        for (let i = ho.length - 1; i >= 0; i--) { const e = ho[i]; e.x += v * dt; e.y += rnd(-1, 1) * 0.15 * dt; if (e.x > 0.49 - rnd(0, 0.04)) ho.splice(i, 1); }
        for (let i = ph.length - 1; i >= 0; i--) { ph[i].d += dt * 260; if (ph[i].d > 260) ph.splice(i, 1); }
        for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > 0.5) fx.splice(i, 1); }
        for (const b of bg) { b.x += rnd(-1, 1) * 0.02 * dt; b.y += rnd(-1, 1) * 0.04 * dt; b.y = clamp(b.y, 0.06, 0.94); b.x = b.q > 0 ? clamp(b.x, 0.03, 0.44) : clamp(b.x, 0.56, 0.97); }
      },
      draw(g, w, h) {
        const t = V.t, c = COL[S.color], col = H.wlColor(1240 / c.Eg), I = st.I * 1000; V.render(g, w, h, () => {
        const x0 = 300, x1 = 700, y0 = 180, y1 = 270, X = u => x0 + u * (x1 - x0), Y = u => y0 + u * (y1 - y0);
        // glow
        const gl = clamp(I / 20, 0, 1.3);
        if (gl > 0.01) { const gr = g.createRadialGradient(500, 225, 5, 500, 225, 60 + 160 * gl); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = clamp(gl, 0, 1) * 0.55; g.fillStyle = gr; g.fillRect(250, 20, 500, 330); g.globalAlpha = 1; }
        g.fillStyle = 'rgba(244,114,182,.16)'; g.fillRect(x0, y0, 200, y1 - y0); g.fillStyle = 'rgba(96,165,250,.16)'; g.fillRect(500, y0, 200, y1 - y0);
        const dw = 14 * Math.sqrt(Math.max(0.05, c.Eg - (S.V > 0 ? st.Vd : S.V))) ; g.fillStyle = 'rgba(250,204,21,.13)'; g.fillRect(500 - dw, y0, 2 * dw, y1 - y0);
        g.strokeStyle = '#64748b'; g.lineWidth = 2; g.strokeRect(x0, y0, 400, y1 - y0);
        t(g, 'p', 320, y0 - 14, { s: 20, c: '#f9a8d4' }); t(g, 'n', 680, y0 - 14, { s: 20, c: '#93c5fd' });
        for (const b of bg) { const x = X(b.x), y = Y(b.y); if (b.q > 0) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.strokeStyle = 'rgba(248,113,113,.5)'; g.lineWidth = 1.5; g.stroke(); } else dot(g, x, y, 'rgba(56,189,248,.45)', 4); }
        for (const e of ho) { g.beginPath(); g.arc(X(e.x), Y(e.y), 6, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 2.2; g.stroke(); H.text(g, '+', X(e.x), Y(e.y) - .5, { s: 10, c: '#fca5a5' }); }
        for (const e of el) dot(g, X(e.x), Y(e.y), '#38bdf8', 5.5);
        for (const f of fx) { g.beginPath(); g.arc(X(f.x), Y(f.y), 3 + f.t * 30, 0, 7); g.strokeStyle = col; g.globalAlpha = 1 - f.t / 0.5; g.lineWidth = 2.5; g.stroke(); g.globalAlpha = 1; }
        for (const p of ph) photonW(g, X(p.x) + Math.cos(p.a) * p.d, Y(p.y) + Math.sin(p.a) * p.d, p.a, col);
        // circuit
        const fwd = S.V >= 0;
        wire(g, [[x0, 225], [230, 225], [230, 380], [420, 380]]); wire(g, [[440, 380], [600, 380]]); wire(g, [[680, 380], [770, 380], [770, 225], [x1, 225]]);
        battery(g, V, 420, 380, 440, 380, fwd, Math.abs(S.V).toFixed(2) + ' V');
        resistor(g, 600, 380, 680, 380); t(g, 'R = ' + S.R + ' Ω', 640, 412, { s: 13, c: '#fbbf24', dir: 'ltr' });
        meter(g, V, 770, 300, 'mA', I.toFixed(1));
        if (I > 0.05) flow(g, [[230, 380], [230, 225], [x0, 225]], -tA * clamp(I * 6, 4, 120) * -1, '#38bdf8'), flow(g, [[x1, 225], [770, 225], [770, 380], [440, 380]], tA * clamp(I * 6, 4, 120), '#38bdf8');
        t(g, fwd ? 'انحياز أمامي' : 'انحياز عكسي', 330, 425, { s: 14, c: fwd ? '#86efac' : '#fca5a5' });
        // band picture: electron falls through Eg
        const bx = 40, by = 40; g.fillStyle = 'rgba(30,41,82,.85)'; H.rr(g, bx - 10, by - 14, 200, 140, 10); g.fill();
        const gp = c.Eg * 22; g.fillStyle = 'rgba(96,165,250,.35)'; g.fillRect(bx + 10, by + 6, 160, 16); g.fillStyle = 'rgba(56,189,248,.25)'; g.fillRect(bx + 10, by + 22 + gp, 160, 16);
        t(g, 'توصيل', bx + 150, by + 14, { s: 12, c: '#e2e8f0', a: 'right' }); t(g, 'تكافؤ', bx + 150, by + 30 + gp, { s: 12, c: '#e2e8f0', a: 'right' });
        const u = (tA * 0.9) % 1; dot(g, bx + 40, by + 14 + u * (gp + 16), '#38bdf8', 5); g.beginPath(); g.arc(bx + 40, by + 30 + gp, 6, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 2; g.stroke();
        if (I > 0.05) photonW(g, bx + 80 + u * 60, by + 30 + gp / 2, 0, col, 12);
        t(g, `hf = Eg = ${c.Eg} eV`, bx + 90, by + 64 + gp, { s: 13, c: col, dir: 'ltr' });
        });
        const N = ETA * st.I / QE;
        M.I.textContent = I.toFixed(2); M.Vd.textContent = (S.V > 0 ? st.Vd : S.V).toFixed(2); M.E.textContent = c.Eg.toFixed(2); M.L.textContent = (1240 / c.Eg).toFixed(0); M.N.innerHTML = N > 1 ? sciH(N, 2) : '0'; M.P.textContent = (ETA * st.I * c.Eg * 1000).toFixed(2);
        api.cap(caption());
        const P = H.plot(G0, { x0: 0, x1: 3.6, y0: 0, y1: 35, xl: 'Vd (V)', yl: 'I (mA)', xt: [1, 2, 3] });
        for (const k of ['red', 'green', 'blue']) { P.g.strokeStyle = H.wlColor(1240 / COL[k].Eg); P.g.globalAlpha = k === S.color ? 1 : .35; P.g.lineWidth = k === S.color ? 3 : 1.5; P.g.beginPath(); let first = true; for (const [x, y] of curve(k)) { if (y > 36) break; first ? P.g.moveTo(P.X(x), P.Y(y)) : P.g.lineTo(P.X(x), P.Y(y)); first = false; } P.g.stroke(); }
        P.g.globalAlpha = 1;
        if (S.V > 0) { P.g.strokeStyle = 'rgba(251,191,36,.6)'; P.g.setLineDash([4, 3]); P.g.beginPath(); P.g.moveTo(P.X(0), P.Y(Math.min(35, S.V / (S.R + RS) * 1000))); P.g.lineTo(P.X(Math.min(3.6, S.V)), P.Y(S.V > 3.6 ? (S.V - 3.6) / (S.R + RS) * 1000 : 0)); P.g.stroke(); P.g.setLineDash([]); }
        P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.V > 0 ? st.Vd : 0), P.Y(Math.min(35, I)), 5, 0, 7); P.g.fill();
      },
    };
  }

  // =====================================================================================
  // 4) SOLAR CELL
  // =====================================================================================
  function solar(api, ui, pre) {
    const V = view(api, 1000, 450, [[[60, 0, 660, 440]], [[600, 140, 980, 440]]]);
    const S = { light: clamp(num(pre.light, 70), 0, 100), R: clamp(num(pre.R, 15), 1, 500), arr: pick(pre.arr, ['1', 's2', 's3', 'p2'], '1') };
    const ISC = 0.035, I0 = 1e-9, NF = 1.2;
    const conf = () => ({ ns: S.arr === 's2' ? 2 : S.arr === 's3' ? 3 : 1, np: S.arr === 'p2' ? 2 : 1 });
    const Iarr = (Vv, L) => { const c = conf(), Iph = ISC * L / 100; return c.np * (Iph - I0 * (Math.exp(Vv / (c.ns * NF * VT)) - 1)); };
    const Voc = L => { const c = conf(); return L <= 0 ? 0 : c.ns * NF * VT * Math.log(ISC * L / 100 / I0 + 1); };
    function op() { const vo = Voc(S.light); if (vo <= 0) return { V: 0, I: 0 }; const v = bisect(x => Iarr(x, S.light) - x / S.R, 0, vo); return { V: v, I: v / S.R }; }
    let st = op(), ph = [], pr = [], fx = [], acc = 0, tA = 0, pe = 0;
    ui.note('الخلية الشمسية ملتقى pn بطبقة n رقيقة يدخلها الضوء. الفوتون الذي طاقته ≥ 1.1 eV (للسليكون) <b>يولد زوج إلكترون–فجوة</b>، و<b>مجال منطقة الاستنزاف</b> يدفع الإلكترون إلى n والفجوة إلى p، فتنشأ <b>قوة دافعة كهربائية</b> (~0.5 V) ويمر تيار في الحمل.');
    ui.slider('شدة الضوء الساقط', 0, 100, 1, S.light, v => v + ' %  (' + (v * 10) + ' W/m²)', v => { S.light = v; });
    ui.slider('مقاومة الحمل R', 1, 500, 1, S.R, v => v + ' Ω', v => { S.R = v; });
    ui.select('ربط الخلايا', [['1', 'خلية واحدة'], ['s2', 'خليتان على التوالي'], ['s3', 'ثلاث خلايا على التوالي'], ['p2', 'خليتان على التوازي']], S.arr, k => { S.arr = k; });
    const M = ui.meters([['Voc', 'فولطية الدائرة المفتوحة (V)'], ['Isc', 'تيار القصر (mA)'], ['V', 'فولطية الحمل (V)'], ['I', 'تيار الحمل (mA)'], ['P', 'القدرة المجهزة (mW)'], ['eta', 'الكفاءة %']]);
    const G0 = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> لماذا تُربط الخلايا الشمسية على التوالي؟ ← <b>لزيادة الفولطية</b>. وعلى التوازي؟ ← <b>لزيادة التيار والقدرة</b>. وتُستعمل مصدراً للطاقة في الأقمار الصناعية.');
    function caption() {
      if (S.light === 0) return 'الخلية في <b>الظلام</b>: لا فوتونات فلا تتولد أزواج إلكترون–فجوة، فلا قوة دافعة ولا تيار.';
      const c = conf();
      let s = `كل فوتون ممتص يولد زوجاً، و<b>المجال في منطقة الاستنزاف</b> يفصله: الإلكترون إلى n (الوجه العلوي) والفجوة إلى p، فيصبح n سالباً و p موجباً. الفولطية ${st.V.toFixed(2)} V والتيار ${(st.I * 1000).toFixed(1)} mA.`;
      if (S.R > 3 * Voc(S.light) / (c.np * ISC * S.light / 100)) s += ' المقاومة كبيرة: الخلية قريبة من <b>الدائرة المفتوحة</b> (V ≈ Voc والتيار صغير).';
      else if (st.V < 0.5 * Voc(S.light)) s += ' المقاومة صغيرة: قريبة من <b>القصر</b> (التيار ≈ Isc ∝ شدة الضوء، والفولطية صغيرة).';
      else s += ' قرب <b>نقطة القدرة العظمى</b>.';
      return s;
    }
    return {
      step(dt) {
        tA += dt; st = op();
        acc += dt * S.light * 0.22; while (acc > 1) { acc--; ph.push({ x: rnd(260, 600), y: 60, ty: rnd(196, 300) }); }
        for (let i = ph.length - 1; i >= 0; i--) { const p = ph[i]; p.y += 300 * dt; if (p.y >= p.ty) { ph.splice(i, 1); fx.push({ x: p.x, y: p.y, t: 0 }); pr.push({ x: p.x, y: p.y, q: -1 }, { x: p.x + 6, y: p.y, q: 1 }); } }
        for (let i = pr.length - 1; i >= 0; i--) {
          const c = pr[i], inDep = c.y > 205 && c.y < 235, v = inDep ? 160 : 60;
          c.y += (c.q < 0 ? -v : v) * dt; c.x += rnd(-1, 1) * 30 * dt;
          if (c.q < 0 && c.y < 178) pr.splice(i, 1); else if (c.q > 0 && c.y > 330) pr.splice(i, 1);
        }
        for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > 0.5) fx.splice(i, 1); }
        pe += dt * clamp(st.I * 1000 * 2.5, 0, 140);
      },
      draw(g, w, h) {
        const t = V.t, L = S.light, c = conf(); V.render(g, w, h, () => {
        // sun
        const sx = 120, sy = 60; g.save(); g.shadowColor = '#fde047'; g.shadowBlur = 10 + L * 0.4; g.beginPath(); g.arc(sx, sy, 28, 0, 7); g.fillStyle = L > 0 ? '#facc15' : '#3f3f46'; g.fill(); g.restore();
        if (L > 0) { g.strokeStyle = 'rgba(250,204,21,.7)'; g.lineWidth = 2; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; g.beginPath(); g.moveTo(sx + 34 * Math.cos(a), sy + 34 * Math.sin(a)); g.lineTo(sx + (40 + L * 0.12) * Math.cos(a), sy + (40 + L * 0.12) * Math.sin(a)); g.stroke(); } }
        t(g, 'ضوء ' + L + ' %', sx, sy + 56, { s: 13, c: '#fde68a' });
        // cell layers
        g.fillStyle = 'rgba(96,165,250,.25)'; g.fillRect(240, 180, 380, 30); g.fillStyle = 'rgba(250,204,21,.15)'; g.fillRect(240, 210, 380, 26); g.fillStyle = 'rgba(244,114,182,.2)'; g.fillRect(240, 236, 380, 96);
        g.strokeStyle = '#64748b'; g.lineWidth = 2; g.strokeRect(240, 180, 380, 152);
        g.fillStyle = '#94a3b8'; for (let k = 0; k < 6; k++) g.fillRect(256 + k * 66, 172, 16, 9); g.fillRect(240, 332, 380, 9);
        t(g, 'n (رقيقة)', 232, 195, { s: 13, c: '#93c5fd', a: 'right' }); t(g, 'منطقة الاستنزاف', 232, 223, { s: 12, c: '#fde68a', a: 'right' }); t(g, 'p', 232, 285, { s: 18, c: '#f9a8d4', a: 'right' });
        H.arrow(g, 610, 232, 610, 213, '#fde68a', 2, 7); t(g, 'E', 600, 223, { s: 12, c: '#fde68a', dir: 'ltr', a: 'right' });
        for (const p of ph) photonW(g, p.x, p.y, Math.PI / 2, '#fde047');
        for (const f of fx) { g.beginPath(); g.arc(f.x, f.y, 3 + f.t * 24, 0, 7); g.strokeStyle = '#fb923c'; g.globalAlpha = 1 - f.t / 0.5; g.lineWidth = 2; g.stroke(); g.globalAlpha = 1; }
        for (const q of pr) { if (q.q < 0) dot(g, q.x, q.y, '#38bdf8', 5); else { g.beginPath(); g.arc(q.x, q.y, 5.5, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 2; g.stroke(); } }
        t(g, '−', 640, 186, { s: 18, c: '#60a5fa' }); t(g, '+', 640, 330, { s: 18, c: '#f87171' });
        // external circuit: top contact → load → bottom contact
        const pathC = [[620, 176], [800, 176], [800, 400], [430, 400], [430, 341]];
        wire(g, [[600, 176], [620, 176]]); wire(g, [[620, 176], [800, 176], [800, 230]]); resistor(g, 800, 230, 800, 330); wire(g, [[800, 330], [800, 400], [700, 400]]); wire(g, [[660, 400], [430, 400], [430, 341]]);
        meter(g, V, 680, 400, 'mA', (st.I * 1000).toFixed(1));
        // bulb on load
        const Pw = st.V * st.I, glow = clamp(Pw / (0.016 * c.ns * c.np), 0, 1); g.save(); g.shadowColor = '#fde047'; g.shadowBlur = 30 * glow; g.beginPath(); g.arc(860, 280, 20, 0, 7); g.fillStyle = `rgba(250,204,21,${0.12 + glow * 0.85})`; g.fill(); g.restore();
        wire(g, [[800, 250], [860, 250], [860, 260]], '#64748b', 2); wire(g, [[860, 300], [860, 310], [800, 310]], '#64748b', 2);
        t(g, 'R = ' + S.R + ' Ω', 880, 340, { s: 13, c: '#fbbf24', dir: 'ltr' });
        wire(g, [[800, 176], [930, 176], [930, 196]], '#64748b', 2); wire(g, [[800, 400], [930, 400], [930, 380]], '#64748b', 2); meter(g, V, 930, 288 - 70, 'V', null, '#a78bfa'); wire(g, [[930, 240], [930, 380]], '#64748b', 2);
        t(g, st.V.toFixed(3) + ' V', 930, 150 + 34, { s: 14, c: '#c4b5fd', dir: 'ltr' });
        if (st.I > 1e-5) flow(g, [[430, 341], [430, 400], [800, 400], [800, 176], [620, 176]], -pe * 1 * -1, '#38bdf8');
        if (c.ns > 1 || c.np > 1) { const lab = c.ns > 1 ? `${c.ns} خلايا على التوالي` : 'خليتان على التوازي'; H.rr(g, 250, 380, 160, 34, 8); g.fillStyle = '#1e293b'; g.fill(); t(g, lab, 330, 397, { s: 13, c: '#fde68a' }); }
        });
        const vo = Voc(L), isc = c.np * ISC * L / 100, P = st.V * st.I, Pin = L / 100 * 1000 * 1e-4 * c.ns * c.np;
        M.Voc.textContent = vo.toFixed(3); M.Isc.textContent = (isc * 1000).toFixed(1); M.V.textContent = st.V.toFixed(3); M.I.textContent = (st.I * 1000).toFixed(2); M.P.textContent = (P * 1000).toFixed(2); M.eta.textContent = Pin > 0 ? (P / Pin * 100).toFixed(1) : '0';
        api.cap(caption());
        const vmax = 3 * 0.62, imax = 2 * ISC * 1000 * 1.1;
        const PL = H.plot(G0, { x0: 0, x1: c.ns * 0.65, y0: 0, y1: c.np * 40, xl: 'V (V)', yl: 'I (mA)' });
        for (const LL of [25, 50, 75, 100]) { PL.g.strokeStyle = 'rgba(250,204,21,.25)'; PL.g.lineWidth = 1; PL.g.beginPath(); const voL = Voc(LL); for (let i = 0; i <= 80; i++) { const x = voL * i / 80, y = Iarr(x, LL) * 1000; i ? PL.g.lineTo(PL.X(x), PL.Y(y)) : PL.g.moveTo(PL.X(x), PL.Y(y)); } PL.g.stroke(); }
        if (vo > 0) { PL.g.strokeStyle = '#facc15'; PL.g.lineWidth = 2.6; PL.g.beginPath(); for (let i = 0; i <= 100; i++) { const x = vo * i / 100, y = Iarr(x, L) * 1000; i ? PL.g.lineTo(PL.X(x), PL.Y(y)) : PL.g.moveTo(PL.X(x), PL.Y(y)); } PL.g.stroke(); }
        PL.g.strokeStyle = 'rgba(251,146,60,.8)'; PL.g.setLineDash([4, 3]); PL.g.beginPath(); PL.g.moveTo(PL.X(0), PL.Y(0)); const xe = Math.min(c.ns * 0.65, c.np * 0.04 * S.R); PL.g.lineTo(PL.X(xe), PL.Y(xe / S.R * 1000)); PL.g.stroke(); PL.g.setLineDash([]);
        PL.g.fillStyle = '#fff'; PL.g.beginPath(); PL.g.arc(PL.X(st.V), PL.Y(st.I * 1000), 5, 0, 7); PL.g.fill();
        H.text(PL.g, 'خط الحمل', PL.X(xe * 0.35) - 4, PL.Y(xe * 0.35 / S.R * 1000) - 10, { s: 11, c: '#fdba74' });
        void vmax; void imax;
      },
    };
  }

  // =====================================================================================
  // 5) PHOTODIODE
  // =====================================================================================
  function photodiode(api, ui, pre) {
    const V = view(api, 1000, 450, [[[220, 0, 800, 440]]]);
    const S = { light: clamp(num(pre.light, 50), 0, 100), V: clamp(num(pre.V, 5), -2, 10), graph: 'il' };
    const I0 = 2e-9, RL = 1000, RLEAK = 2e9, IPH = 50e-6;
    const Iph = L => IPH * L / 100;
    function cur(Vb, L) { // reverse current positive; diode reverse voltage = Vb − I·RL
      const f = I => { const vd = Vb - I * RL; return I - Iph(L) - I0 * (1 - Math.exp(clamp(-vd / VT, -80, 80))) - vd / RLEAK; };
      return bisect(f, -0.05, 0.05, 90);
    }
    let I = cur(S.V, S.light), ph = [], pr = [], fx = [], acc = 0, tA = 0, pe = 0, thT = 0;
    ui.note('الثنائي المتحسس للضوء يُربط <b>بانحياز عكسي</b>: في الظلام يمر تيار عكسي صغير جداً (يُهمل). الضوء الساقط على الملتقى <b>يولد حاملات جديدة</b> يجرفها المجال، فيزداد التيار <b>طردياً مع شدة الضوء</b>.');
    ui.slider('شدة الضوء الساقط', 0, 100, 1, S.light, v => v + ' %', v => { S.light = v; });
    ui.slider('فولطية الانحياز العكسي', -2, 10, 0.05, S.V, v => v < 0 ? 'أمامي ' + (-v).toFixed(2) + ' V' : v.toFixed(2) + ' V', v => { S.V = v; });
    ui.select('المخطط', [['il', 'التيار – شدة الضوء'], ['iv', 'التيار – الفولطية العكسية']], S.graph, k => { S.graph = k; });
    const M = ui.meters([['I', 'التيار العكسي (µA)'], ['Iph', 'التيار الضوئي (µA)'], ['Id', 'تيار الظلام (nA)'], ['W', 'عرض منطقة الاستنزاف'], ['ratio', 'نسبة تيار الضوء إلى الكلي', true]]);
    const G0 = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> علل: يُحيَّز الثنائي المتحسس للضوء عكسياً قبل سقوط الضوء عليه ← لكي يكون التيار في الظلام ضعيفاً جداً فيُهمل، فيصبح التيار المقيس ناتجاً عن الضوء فقط. جرّب الانحياز <b>الأمامي</b> لترى كيف يطغى التيار الأمامي على أثر الضوء.');
    const wdep = () => 0.05 * Math.sqrt(0.7 + Math.max(-0.6, S.V - I * RL));
    function caption() {
      const id = cur(S.V, 0), ipv = I - id;
      if (S.V < 0) return `<b>انحياز أمامي</b>: يمر تيار أمامي كبير (${si(-I, 'A')}) لا علاقة له بالضوء تقريباً، فتغير الضوء لا يكاد يُلاحظ. لذلك <b>لا يُستعمل</b> الثنائي المتحسس للضوء بانحياز أمامي.`;
      if (S.light === 0) return `<b>ظلام + انحياز عكسي</b>: منطقة الاستنزاف واسعة، ولا يمر إلا تيار صغير جداً (${si(id, 'A')}) من حاملات تتولد حرارياً، أي إن التيار ≈ صفر.`;
      return `الضوء (${S.light} %) يولد أزواج إلكترون–فجوة في منطقة الاستنزاف؛ <b>المجال</b> يجرف الإلكترونات إلى n والفجوات إلى p فيمر تيار ${si(I, 'A')}، منه ${si(ipv, 'A')} ضوئي. ضاعف الشدة يتضاعف التيار (<b>I ∝ شدة الضوء</b>)، وتغيير الفولطية العكسية لا يغيره تقريباً.`;
    }
    return {
      step(dt) {
        tA += dt; I = cur(S.V, S.light);
        acc += dt * S.light * 0.2; while (acc > 1) { acc--; ph.push({ x: rnd(440, 560), y: 40, ty: rnd(165, 255) }); }
        thT += dt; if (thT > 1.6) { thT = 0; if (S.V >= 0) { const y = rnd(170, 250); pr.push({ x: 500, y, q: -1, th: 1 }, { x: 500, y: y + 4, q: 1, th: 1 }); fx.push({ x: 500, y, t: 0, c: '#94a3b8' }); } }
        for (let i = ph.length - 1; i >= 0; i--) { const p = ph[i]; p.y += 280 * dt; if (p.y >= p.ty) { ph.splice(i, 1); fx.push({ x: p.x, y: p.y, t: 0, c: '#fb923c' }); pr.push({ x: p.x, y: p.y, q: -1 }, { x: p.x, y: p.y + 5, q: 1 }); } }
        const half = wdep() * 400;
        for (let i = pr.length - 1; i >= 0; i--) { const c = pr[i], inD = Math.abs(c.x - 500) < half + 4, v = S.V >= 0 ? (inD ? 220 : 110) : 30; c.x += (c.q < 0 ? v : -v) * dt; c.y += rnd(-1, 1) * 20 * dt; if (c.x > 700 || c.x < 300) pr.splice(i, 1); }
        for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > 0.5) fx.splice(i, 1); }
        pe += dt * clamp(Math.abs(I) * 1e6 * 2, 0, 140) * Math.sign(I);
      },
      draw(g, w, h) {
        const t = V.t, L = S.light, half = wdep() * 400; V.render(g, w, h, () => {
        // lamp
        g.save(); g.shadowColor = '#fde047'; g.shadowBlur = L * 0.4; g.beginPath(); g.arc(500, 14, 18, 0, 7); g.fillStyle = L > 0 ? '#fde047' : '#3f3f46'; g.fill(); g.restore();
        if (L > 0) { g.globalAlpha = 0.05 + L / 100 * 0.18; g.fillStyle = '#fde047'; g.beginPath(); g.moveTo(480, 26); g.lineTo(440, 160); g.lineTo(560, 160); g.lineTo(520, 26); g.fill(); g.globalAlpha = 1; }
        t(g, 'ضوء ' + L + ' %', 570, 16, { s: 13, c: '#fde68a', a: 'left' });
        g.fillStyle = 'rgba(244,114,182,.16)'; g.fillRect(300, 160, 200, 100); g.fillStyle = 'rgba(96,165,250,.16)'; g.fillRect(500, 160, 200, 100);
        g.fillStyle = 'rgba(250,204,21,.15)'; g.fillRect(500 - half, 160, 2 * half, 100); g.save(); g.setLineDash([5, 4]); g.strokeStyle = 'rgba(250,204,21,.6)'; g.strokeRect(500 - half, 160, 2 * half, 100); g.restore();
        g.strokeStyle = '#64748b'; g.lineWidth = 2; g.strokeRect(300, 160, 400, 100);
        t(g, 'p', 330, 145, { s: 20, c: '#f9a8d4' }); t(g, 'n', 670, 145, { s: 20, c: '#93c5fd' }); if (half > 30) t(g, 'E', 500, 275, { s: 13, c: '#fde68a', dir: 'ltr' });
        if (half > 30) H.arrow(g, 500 + half - 6, 270, 500 - half + 6, 270, '#fde68a', 2, 7);
        for (const p of ph) photonW(g, p.x, p.y, Math.PI / 2, '#fde047');
        for (const f of fx) { g.beginPath(); g.arc(f.x, f.y, 3 + f.t * 22, 0, 7); g.strokeStyle = f.c; g.globalAlpha = 1 - f.t / 0.5; g.lineWidth = 2; g.stroke(); g.globalAlpha = 1; }
        for (const q of pr) { if (q.q < 0) dot(g, q.x, q.y, '#38bdf8', 5); else { g.beginPath(); g.arc(q.x, q.y, 5.5, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 2; g.stroke(); } }
        // circuit: battery + on n (reverse)
        const rev = S.V >= 0;
        wire(g, [[300, 210], [230, 210], [230, 380], [400, 380]]); wire(g, [[420, 380], [560, 380]]); wire(g, [[640, 380], [770, 380], [770, 210], [700, 210]]);
        battery(g, V, 400, 380, 420, 380, !rev, Math.abs(S.V).toFixed(2) + ' V'); resistor(g, 560, 380, 640, 380); t(g, '1 kΩ', 600, 410, { s: 12, c: '#fbbf24', dir: 'ltr' });
        meter(g, V, 770, 300, 'µA', (I * 1e6).toFixed(2));
        t(g, rev ? 'انحياز عكسي' : 'انحياز أمامي', 320, 425, { s: 14, c: rev ? '#86efac' : '#fca5a5' });
        if (Math.abs(I) > 2e-7) flow(g, [[420, 380], [770, 380], [770, 210], [700, 210]], pe, '#38bdf8'), flow(g, [[300, 210], [230, 210], [230, 380], [400, 380]], pe, '#38bdf8');
        });
        const id = cur(S.V, 0);
        M.I.textContent = (I * 1e6).toFixed(3); M.Iph.textContent = (Iph(L) * 1e6).toFixed(2); M.Id.textContent = (id * 1e9).toFixed(2); M.W.textContent = (wdep() * 2 * 100).toFixed(0) + ' %';
        M.ratio.textContent = Math.abs(I) > 1e-12 ? (Math.abs(I - id) / Math.abs(I) * 100).toFixed(1) + ' %' : '—';
        api.cap(caption());
        if (S.graph === 'il') {
          const P = H.plot(G0, { x0: 0, x1: 100, y0: 0, y1: 55, xl: 'الشدة %', yl: 'I (µA)', xt: [25, 50, 75] });
          P.g.strokeStyle = '#facc15'; P.g.lineWidth = 2.5; P.g.beginPath(); for (let l = 0; l <= 100; l += 5) { const y = clamp(cur(Math.max(S.V, 0), l) * 1e6, 0, 55); l ? P.g.lineTo(P.X(l), P.Y(y)) : P.g.moveTo(P.X(0), P.Y(y)); } P.g.stroke();
          P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(L), P.Y(clamp(I * 1e6, 0, 55)), 5, 0, 7); P.g.fill();
        } else {
          const P = H.plot(G0, { x0: 0, x1: 10, y0: 0, y1: 55, xl: 'V عكسي (V)', yl: 'I (µA)', xt: [2, 4, 6, 8] });
          for (const l of [0, 25, 50, 75, 100]) { P.g.strokeStyle = l === 0 ? '#94a3b8' : 'rgba(250,204,21,' + (0.3 + l / 150) + ')'; P.g.lineWidth = 1.6; P.g.beginPath(); for (let v = 0; v <= 10; v += 0.25) { const y = cur(v, l) * 1e6; v ? P.g.lineTo(P.X(v), P.Y(y)) : P.g.moveTo(P.X(0), P.Y(y)); } P.g.stroke(); H.text(P.g, l + '%', P.X(9.4), P.Y(cur(10, l) * 1e6) - 7, { s: 10, c: '#fde68a', dir: 'ltr' }); }
          P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(clamp(S.V, 0, 10)), P.Y(clamp(I * 1e6, 0, 55)), 5, 0, 7); P.g.fill();
        }
      },
    };
  }

  // =====================================================================================
  // 6) ZENER REGULATOR
  // =====================================================================================
  function zener(api, ui, pre) {
    const V = view(api, 1000, 450, [[[0, 60, 620, 440]], [[630, 40, 990, 380]]]);
    const S = { Vin: clamp(num(pre.Vin, 12), 0, 20), Vz: num(pre.Vz, 6.2), rip: clamp(num(pre.rip, 1), 0, 3), RL: clamp(num(pre.RL, 1000), 100, 5000), load: pre.load !== false };
    const RS = 220, RZ = 5, KNEE = 0.08, PZMAX = 0.5;
    const Iz = v => v >= 0 ? KNEE / RZ * Math.log1p(Math.exp(clamp((v - S.Vz) / KNEE, -60, 60))) + 1e-9 * v : -1e-12 * (Math.exp(clamp(-v / (2 * VT), -80, 30)) - 1);
    const solve = vin => { const RL = S.load ? S.RL : 1e12; const vo = bisect(v => (vin - v) / RS - Iz(v) - v / RL, -1.5, Math.max(0.1, vin + 1)); return { vo, is: (vin - vo) / RS, iz: Iz(vo), il: vo / RL }; };
    let tA = 0, phS = 0, phZ = 0, phL = 0, fx = [], fxT = 0, hist = [];
    const vinAt = tt => S.Vin + S.rip * Math.sin(2 * Math.PI * tt / 1.6);
    ui.note('ثنائي زينر يُربط <b>بانحياز عكسي</b> ويعمل في منطقة <b>الانهيار</b>: عندما تتجاوز الفولطية Vz يمر فيه تيار كبير يمتص الزيادة، فتبقى فولطية الحمل <b>ثابتة تقريباً</b> مهما تغيّرت فولطية الدخول.');
    ui.slider('فولطية الدخول Vin', 0, 20, 0.1, S.Vin, v => v.toFixed(1) + ' V', v => { S.Vin = v; });
    ui.slider('تموج فولطية الدخول (±)', 0, 3, 0.1, S.rip, v => '±' + v.toFixed(1) + ' V', v => { S.rip = v; });
    ui.select('فولطية زينر Vz', [['3.3', '3.3 V'], ['5.1', '5.1 V'], ['6.2', '6.2 V'], ['9.1', '9.1 V']], String(S.Vz), k => { S.Vz = +k; });
    ui.slider('مقاومة الحمل RL', 100, 5000, 10, S.RL, v => v + ' Ω', v => { S.RL = v; });
    const r = ui.row(); const bL = ui.button(r, '', '', () => { S.load = !S.load; sync(); }); const sync = () => { bL.textContent = S.load ? '✂ افصل الحمل' : '🔌 صِل الحمل'; bL.className = 'ph-btn wide ' + (S.load ? 'on' : ''); }; sync();
    const M = ui.meters([['vi', 'فولطية الدخول (V)'], ['vo', 'فولطية الخرج (V)'], ['is', 'تيار المقاومة Rs (mA)'], ['iz', 'تيار زينر (mA)'], ['il', 'تيار الحمل (mA)'], ['pz', 'قدرة زينر (mW)']]);
    const G0 = ui.graph();
    ui.note('القانون: I<sub>s</sub> = (V<sub>in</sub> − V<sub>z</sub>)/R<sub>s</sub> = I<sub>z</sub> + I<sub>L</sub>. أي زيادة في V<sub>in</sub> تظهر هبوطاً على R<sub>s</sub> ويمتص زينر التيار الزائد. Rs = 220 Ω ، rz = 5 Ω.');
    function caption(o, vin) {
      if (vin < S.Vz * 0.98 || o.iz < 2e-4) return `Vin = ${vin.toFixed(2)} V أقل من فولطية الانهيار (${S.Vz} V): زينر <b>لا يوصل</b> (تيار عكسي مهمل)، فالخرج يتبع الدخول: V<sub>out</sub> = V<sub>in</sub>·RL/(RL+Rs) = ${o.vo.toFixed(2)} V، <b>بلا تنظيم</b>.`;
      let s = `<b>منطقة الانهيار</b>: زينر يوصل ${(o.iz * 1000).toFixed(1)} mA، والخرج ثابت عند ≈ <b>${o.vo.toFixed(2)} V</b>. الفرق (${(vin - o.vo).toFixed(2)} V) يهبط على Rs.`;
      if (S.rip > 0) s += ' لاحظ على الشاشة: <b>التموج</b> في الدخول يكاد يختفي في الخرج.';
      if (o.iz * o.vo > PZMAX) s += ` <b>تحذير</b>: قدرة زينر ${(o.iz * o.vo * 1000).toFixed(0)} mW تتجاوز 500 mW فيسخن.`;
      return s;
    }
    return {
      step(dt) {
        tA += dt; const o = solve(vinAt(tA)); phS += dt * clamp(o.is * 1000 * 3, 0, 150); phZ += dt * clamp(o.iz * 1000 * 3, 0, 150); phL += dt * clamp(o.il * 1000 * 3, 0, 150);
        fxT += dt * clamp(o.iz * 1000 * 0.8, 0, 25); while (fxT > 1) { fxT--; fx.push({ x: 380 + rnd(-8, 8), y: 240 + rnd(-10, 10), t: 0 }); }
        for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > 0.5) fx.splice(i, 1); }
        hist.push([tA, vinAt(tA), o.vo]); while (hist.length && hist[0][0] < tA - 4.8) hist.shift();
      },
      draw(g, w, h) {
        const t = V.t, vin = vinAt(tA), o = solve(vin); V.render(g, w, h, () => {
        // DC source with ripple (battery + ~)
        wire(g, [[80, 100], [80, 210]]); battery(g, V, 80, 210, 80, 250, true); wire(g, [[80, 250], [80, 380]]);
        t(g, 'Vin', 40, 230, { s: 15, c: '#fde68a', dir: 'ltr' }); t(g, vin.toFixed(2) + ' V', 40, 258, { s: 13, c: '#fde68a', dir: 'ltr' });
        wire(g, [[80, 100], [180, 100]]); resistor(g, 180, 100, 300, 100); t(g, 'Rs = 220 Ω', 240, 74, { s: 13, c: '#fbbf24', dir: 'ltr' }); wire(g, [[300, 100], [560, 100]]);
        wire(g, [[80, 380], [560, 380]]);
        wire(g, [[380, 100], [380, 200]]); diode(g, 380, 290, 380, 200, o.iz > 2e-4, true); wire(g, [[380, 290], [380, 380]]); junction(g, 380, 100); junction(g, 380, 380);
        t(g, 'زينر', 352, 226, { s: 13, c: '#86efac', a: 'right' }); t(g, 'Vz = ' + S.Vz + ' V', 352, 252, { s: 12, c: '#86efac', a: 'right', dir: 'ltr' });
        if (S.load) { resistor(g, 500, 100, 500, 380); junction(g, 500, 100); junction(g, 500, 380); t(g, 'RL', 534, 240, { s: 14, c: '#fbbf24', dir: 'ltr' }); }
        else { wire(g, [[500, 100], [500, 160]]); wire(g, [[500, 330], [500, 380]]); g.strokeStyle = '#94a3b8'; g.lineWidth = 3; g.beginPath(); g.moveTo(500, 160); g.lineTo(530, 190); g.stroke(); t(g, 'حمل مفصول', 534, 250, { s: 12, c: '#94a3b8' }); }
        for (const f of fx) { g.beginPath(); g.arc(f.x, f.y, 3 + f.t * 26, 0, 7); g.strokeStyle = '#f97316'; g.globalAlpha = 1 - f.t / 0.5; g.lineWidth = 2; g.stroke(); g.globalAlpha = 1; }
        // electron flows (opposite conventional): conventional Vin+ → Rs → node → zener/RL → ground → Vin−
        if (o.is > 1e-5) flow(g, [[80, 210], [80, 100], [380, 100]], phS);
        if (o.iz > 1e-5) flow(g, [[380, 100], [380, 380]], phZ, '#38bdf8');
        if (o.il > 1e-5) flow(g, [[380, 100], [500, 100], [500, 380], [380, 380]], phL);
        if (o.is > 1e-5) flow(g, [[380, 380], [80, 380], [80, 250]], phS);
        // voltmeter on output
        wire(g, [[560, 100], [590, 100], [590, 200]], '#64748b', 2); wire(g, [[560, 380], [590, 380], [590, 280]], '#64748b', 2); meter(g, V, 590, 240, 'V', null, '#a78bfa');
        t(g, o.vo.toFixed(2) + ' V', 590, 192, { s: 14, c: '#c4b5fd', dir: 'ltr' });
        // scope: Vin & Vout vs time
        const ox = 650, oy = 70, ow = 320, oh = 270; scope(g, V, ox, oy, ow, oh, 'الدخول والخرج مع الزمن');
        const vmax = 22, Y = v => oy + oh - (v / vmax) * oh;
        const tr = (k, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); hist.forEach((p, i) => { const x = ox + (1 - (tA - p[0]) / 4.8) * ow; i ? g.lineTo(x, Y(p[k])) : g.moveTo(x, Y(p[k])); }); g.stroke(); };
        g.save(); g.beginPath(); g.rect(ox, oy, ow, oh); g.clip(); tr(1, '#facc15', 2); tr(2, '#4ade80', 3);
        g.strokeStyle = 'rgba(134,239,172,.5)'; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(ox, Y(S.Vz)); g.lineTo(ox + ow, Y(S.Vz)); g.stroke(); g.setLineDash([]); g.restore();
        t(g, 'Vin', ox + ow - 8, Y(vin) - 12, { s: 12, c: '#facc15', a: 'right', dir: 'ltr' }); t(g, 'Vout', ox + ow - 8, Y(o.vo) + 14, { s: 12, c: '#4ade80', a: 'right', dir: 'ltr' });
        t(g, '0', ox - 10, oy + oh, { s: 11, c: '#86efac', dir: 'ltr' }); t(g, '20 V', ox + 4, Y(20), { s: 11, c: '#86efac', a: 'left', dir: 'ltr' });
        });
        M.vi.textContent = vin.toFixed(2); M.vo.textContent = o.vo.toFixed(2); M.is.textContent = (o.is * 1000).toFixed(1); M.iz.textContent = (o.iz * 1000).toFixed(1); M.il.textContent = (o.il * 1000).toFixed(1); M.pz.textContent = (o.iz * o.vo * 1000).toFixed(0);
        M.pz.style.color = o.iz * o.vo > PZMAX ? '#f87171' : '';
        api.cap(caption(o, vin));
        const P = H.plot(G0, { x0: 0, x1: 20, y0: 0, y1: 12, xl: 'Vin (V)', yl: 'Vout (V)', xt: [5, 10, 15] });
        P.g.strokeStyle = 'rgba(148,163,184,.5)'; P.g.setLineDash([3, 3]); P.g.beginPath(); P.g.moveTo(P.X(0), P.Y(0)); P.g.lineTo(P.X(12), P.Y(12)); P.g.stroke(); P.g.setLineDash([]);
        P.g.strokeStyle = '#4ade80'; P.g.lineWidth = 2.5; P.g.beginPath(); for (let v = 0; v <= 20.001; v += 0.2) { const y = solve(v).vo; v ? P.g.lineTo(P.X(v), P.Y(y)) : P.g.moveTo(P.X(0), P.Y(y)); } P.g.stroke();
        if (S.rip > 0) { P.g.fillStyle = 'rgba(250,204,21,.15)'; P.g.fillRect(P.X(Math.max(0, S.Vin - S.rip)), P.Y(12), P.X(Math.min(20, S.Vin + S.rip)) - P.X(Math.max(0, S.Vin - S.rip)), P.Y(0) - P.Y(12)); }
        P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(clamp(vin, 0, 20)), P.Y(o.vo), 5, 0, 7); P.g.fill();
        H.text(P.g, 'Vz', P.X(19), P.Y(S.Vz) - 9, { s: 11, c: '#86efac', dir: 'ltr' });
      },
    };
  }

  // =====================================================================================
  // 7) TRANSISTOR
  // =====================================================================================
  function trans(api, ui, pre) {
    const V = view(api, 1000, 460, [[[20, 0, 640, 70]], [[180, 110, 820, 460]], [[20, 260, 190, 400], [820, 220, 990, 370]]]);
    const S = { type: pick(pre.type, ['npn', 'pnp'], 'npn'), cfg: pick(pre.cfg, ['CB', 'CE'], 'CE'), IB: clamp(num(pre.IB, 20), 0, 100), Vin: clamp(num(pre.Vin, 5), 0, 40), beta: clamp(num(pre.beta, 100), 20, 300) };
    const VCC = 12, RC = 2000, PER = 2.4;
    let tA = 0, car = [], acc = 0, wav = null;
    function op(vin) {
      const s = S.type === 'npn' ? 1 : -1, ex = clamp((S.cfg === 'CE' ? s : -s) * vin / VT, -40, 40);
      const IB0 = S.IB * 1e-6, IE0 = (S.beta + 1) * IB0, ICs = (VCC - 0.2) / RC, a = S.beta / (S.beta + 1);
      let IB, IC, IE, sat = false;
      if (S.cfg === 'CE') { IB = IB0 * Math.exp(ex); IC = S.beta * IB; if (IC > ICs) { IC = ICs; sat = true; } IE = IB + IC; }
      else { IE = IE0 * Math.exp(ex); IC = a * IE; if (IC > ICs) { IC = ICs; sat = true; } IB = IE - IC; }
      return { IB, IC, IE, VCE: VCC - IC * RC, sat };
    }
    function analyse() { // one period of the signal
      const s = S.type === 'npn' ? 1 : -1, o0 = op(0), n = 240, vin = [], vout = [];
      let ibm = 1e9, ibM = -1e9, icm = 1e9, icM = -1e9, iem = 1e9, ieM = -1e9;
      for (let i = 0; i < n; i++) { const vi = S.Vin * 1e-3 * Math.sin(2 * Math.PI * i / n), o = op(vi); vin.push(vi); vout.push(0); ibm = Math.min(ibm, o.IB); ibM = Math.max(ibM, o.IB); icm = Math.min(icm, o.IC); icM = Math.max(icM, o.IC); iem = Math.min(iem, o.IE); ieM = Math.max(ieM, o.IE); }
      // vout sign: for npn VC = VCC − IC·RC; for pnp VC = −(VCC − IC·RC) → ac part = −s·ΔIC·RC
      for (let i = 0; i < n; i++) { const o = op(vin[i]); vout[i] = -s * (o.IC - o0.IC) * RC; }
      const vpp = Math.max.apply(null, vout) - Math.min.apply(null, vout);
      const gmRC = o0.sat || o0.IC < 1e-9 ? 0 : o0.IC / VT * RC;
      const AV = S.Vin > 0 ? vpp / (2 * S.Vin * 1e-3) : gmRC;
      const Ai = S.cfg === 'CE' ? (ibM - ibm > 1e-15 ? (icM - icm) / (ibM - ibm) : (o0.sat ? 0 : S.beta)) : (ieM - iem > 1e-15 ? (icM - icm) / (ieM - iem) : S.beta / (S.beta + 1));
      const rin = S.cfg === 'CE' ? (o0.IB > 0 ? VT / o0.IB : Infinity) : (o0.IE > 0 ? VT / o0.IE : Infinity);
      wav = { vin, vout, vpp, AV, Ai, o0, rin, clip: (icM >= (VCC - 0.2) / RC * 0.999 && S.Vin > 0) || icm < o0.IC * 0.05 && S.Vin > 0 };
    }
    ui.note('الباعث يُحيَّز <b>أمامياً</b> فيُرسل الحاملات، والجامع يُحيَّز <b>عكسياً</b> فيجذبها خلال القاعدة <b>الرقيقة قليلة التطعيم</b>؛ لذلك يتحد جزء صغير جداً منها في القاعدة: <b>I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub></b>.');
    const rr = ui.row();
    const bT = {}; ['npn', 'pnp'].forEach(k => bT[k] = ui.button(rr, k, '', () => { S.type = k; syncT(); }));
    const rr2 = ui.row(); const bC = {}; [['CE', 'باعث مشترك'], ['CB', 'قاعدة مشتركة']].forEach(([k, l]) => bC[k] = ui.button(rr2, l, '', () => { S.cfg = k; syncT(); }));
    function syncT() { for (const k in bT) bT[k].classList.toggle('on', k === S.type); for (const k in bC) bC[k].classList.toggle('on', k === S.cfg); analyse(); }
    ui.slider('تيار القاعدة المستمر IB (نقطة التشغيل)', 0, 100, 1, S.IB, v => v + ' µA', v => { S.IB = v; analyse(); });
    ui.slider('سعة إشارة الدخول Vin', 0, 40, 0.5, S.Vin, v => v.toFixed(1) + ' mV', v => { S.Vin = v; analyse(); });
    ui.slider('ربح التيار β = IC/IB', 20, 300, 5, S.beta, v => String(v), v => { S.beta = v; analyse(); });
    const M = ui.meters([['IB', 'IB (µA)'], ['IC', 'IC (mA)'], ['IE', 'IE (mA)'], ['al', 'α = IC/IE'], ['be', 'β = IC/IB'], ['AV', 'ربح الفولطية AV'], ['G', 'ربح القدرة G'], ['ph', 'فرق الطور'], ['rin', 'ممانعة الدخول (rπ أو re)', true]]);
    const G0 = ui.graph();
    ui.note('<b>السؤال الوزاري:</b> في المضخم ذي <b>القاعدة المشتركة</b>: α = IC/IE &lt; 1 والإشارة الخارجة <b>بالطور نفسه</b>. في المضخم ذي <b>الباعث المشترك</b>: ربح التيار IC/IB كبير (يرمز له الكتاب أيضاً بـ α) والإشارة الخارجة <b>بطور معاكس</b> (Δφ = 180°). G = ربح التيار × AV.');
    syncT();
    function caption(o) {
      const nm = S.type === 'npn' ? 'الإلكترونات' : 'الفجوات';
      if (S.IB === 0) return '<b>القطع</b>: لا تيار قاعدة، فملتقى الباعث–قاعدة غير منحاز أمامياً بما يكفي، ولا تُرسل حاملات: I<sub>C</sub> = 0.';
      if (wav.o0.sat) return `<b>الإشباع</b>: I<sub>B</sub> كبير جداً، فالتيار βI<sub>B</sub> أكبر مما تسمح به المقاومة RC (${((VCC - 0.2) / RC * 1000).toFixed(1)} mA)، فيصبح V<sub>CE</sub> ≈ 0.2 V، ولا يستجيب الخرج لزيادة الدخول فتُقَصّ الإشارة وتتشوه. قلل I<sub>B</sub> لتعود نقطة التشغيل إلى المنطقة الفعالة.`;
      let s = `${nm} تنطلق من الباعث، و${(100 / (S.beta + 1)).toFixed(1)} % منها فقط يتحد في القاعدة (I<sub>B</sub>)، والباقي يجذبه الجامع (I<sub>C</sub>). `;
      if (S.cfg === 'CE') s += `<b>باعث مشترك</b>: الدخول تيار القاعدة الصغير يتحكم بتيار الجامع الكبير؛ ربح التيار ${L('IC/IB ≈ ' + wav.Ai.toFixed(0))}، ${S.type === 'pnp' ? 'النصف الموجب للإشارة يقلل الانحياز الأمامي لملتقى الباعث–قاعدة فيقل I<sub>C</sub> ويقل الهبوط على الحمل فتصبح الإشارة الخارجة سالبة' : 'النصف الموجب للإشارة يزيد الانحياز الأمامي فيزداد I<sub>C</sub> ويزداد الهبوط على RC فينخفض جهد الجامع'}: الإشارة الخارجة <b>بطور معاكس</b> (180°).`;
      else s += `<b>قاعدة مشتركة</b>: الدخول تيار الباعث والخرج تيار الجامع، ${L('α = ' + wav.Ai.toFixed(3) + ' &lt; 1')}، لكن ربح الفولطية كبير (${L('AV ≈ ' + wav.AV.toFixed(0))}) لأن ممانعة الدخول صغيرة والخروج كبيرة، والإشارة الخارجة <b>بالطور نفسه</b>.`;
      if (wav.clip) s += ' <b>تشوه</b>: الإشارة كبيرة فيُقطع جزء منها (إشباع/قطع).';
      return s;
    }
    return {
      step(dt) {
        tA += dt; const vi = S.Vin * 1e-3 * Math.sin(2 * Math.PI * tA / PER), o = op(vi);
        acc += dt * clamp(o.IE * 1000 * 9, 0, 70);
        while (acc > 1) { acc--; car.push({ x: rnd(305, 330), y: rnd(160, 230), b: Math.random() < o.IB / Math.max(o.IE, 1e-12), st: 0 }); }
        for (let i = car.length - 1; i >= 0; i--) {
          const c = car[i];
          if (c.st === 0) { c.x += 150 * dt; c.y += rnd(-1, 1) * 40 * dt; c.y = clamp(c.y, 156, 234); if (c.x > 455) { if (c.b) { c.st = 1; } else c.st = 2; } }
          else if (c.st === 1) { c.x += (470 - c.x) * 4 * dt; c.y += 130 * dt; if (c.y > 330) car.splice(i, 1); }
          else { c.x += 230 * dt; c.y += (195 - c.y) * 0.8 * dt; if (c.x > 790) car.splice(i, 1); }
        }
      },
      draw(g, w, h) {
        const t = V.t, npn = S.type === 'npn', vi = S.Vin * 1e-3 * Math.sin(2 * Math.PI * tA / PER), o = op(vi), CE = S.cfg === 'CE'; V.render(g, w, h, () => {
        // stacked current bar: IE = IB + IC
        const IEmax = 7e-3, bw = 380, bx = 40, by = 20, wE = clamp(o.IE / IEmax, 0, 1) * bw, wB = clamp(o.IB / IEmax, 0, 1) * bw;
        g.fillStyle = '#1e293b'; g.fillRect(bx, by, bw, 26); g.fillStyle = '#22c55e'; g.fillRect(bx, by, wE - wB, 26); g.fillStyle = '#f97316'; g.fillRect(bx + wE - wB, by, Math.max(wB, o.IB > 0 ? 1.5 : 0), 26);
        t(g, `IE = ${(o.IE * 1000).toFixed(3)} mA  =  IC ${(o.IC * 1000).toFixed(3)} mA + IB ${(o.IB * 1e6).toFixed(1)} µA`, bx, by + 44, { s: 13, a: 'left', c: '#e2e8f0', dir: 'ltr' });
        t(g, 'IC', bx + bw + 14, by + 8, { s: 12, a: 'left', c: '#22c55e', dir: 'ltr' }); t(g, 'IB', bx + bw + 14, by + 24, { s: 12, a: 'left', c: '#f97316', dir: 'ltr' });
        // transistor body
        const cE = npn ? 'rgba(96,165,250,.30)' : 'rgba(244,114,182,.30)', cB = npn ? 'rgba(244,114,182,.30)' : 'rgba(96,165,250,.30)';
        g.fillStyle = cE; g.fillRect(300, 150, 150, 90); g.fillStyle = cB; g.fillRect(450, 150, 40, 90); g.fillStyle = cE; g.fillRect(490, 150, 190, 90);
        g.strokeStyle = '#64748b'; g.lineWidth = 2; g.strokeRect(300, 150, 380, 90); g.beginPath(); g.moveTo(450, 150); g.lineTo(450, 240); g.moveTo(490, 150); g.lineTo(490, 240); g.stroke();
        const L1 = npn ? 'n' : 'p', L2 = npn ? 'p' : 'n';
        t(g, 'الباعث E', 375, 136, { s: 14, c: '#e2e8f0' }); t(g, 'B', 470, 136, { s: 14, c: '#e2e8f0', dir: 'ltr' }); t(g, 'الجامع C', 585, 136, { s: 14, c: '#e2e8f0' });
        g.globalAlpha = 0.45; t(g, L1 + '⁺', 318, 168, { s: 20, c: '#fff', dir: 'ltr' }); t(g, L2, 470, 168, { s: 20, c: '#fff', dir: 'ltr' }); t(g, L1, 662, 168, { s: 20, c: '#fff', dir: 'ltr' }); g.globalAlpha = 1;
        t(g, 'القاعدة B', 520, 262, { s: 12, c: '#e2e8f0', a: 'left' });
        // carriers
        for (const c of car) { if (npn) dot(g, c.x, c.y, '#38bdf8', 4.5); else { g.beginPath(); g.arc(c.x, c.y, 5, 0, 7); g.strokeStyle = '#f87171'; g.lineWidth = 2; g.stroke(); } }
        // leads
        const E = [220, 195], C = [780, 195], B = [470, 330];
        wire(g, [[300, 195], E]); wire(g, [[680, 195], C]); wire(g, [[470, 240], B]);
        // conventional current arrows (npn: IC into C, IB into B, IE out of E)
        const arr = (x1, y1, x2, y2, lab, val) => { H.arrow(g, x1, y1, x2, y2, '#facc15', 2.5, 9); t(g, lab + ' ' + val, (x1 + x2) / 2, (y1 + y2) / 2 - 16, { s: 12, c: '#fde68a', dir: 'ltr' }); };
        if (npn) { arr(270, 195, 236, 195, 'IE', ''); arr(760, 195, 720, 195, 'IC', ''); arr(470, 310, 470, 280, '', ''); }
        else { arr(236, 195, 270, 195, 'IE', ''); arr(720, 195, 760, 195, 'IC', ''); arr(470, 280, 470, 310, '', ''); }
        t(g, 'IB', 490, 296, { s: 12, c: '#fde68a', a: 'left', dir: 'ltr' });
        // external circuit
        const s = npn ? 1 : -1, srcCircle = (x, y) => { g.beginPath(); g.arc(x, y, 18, 0, 7); g.fillStyle = '#0b1023'; g.fill(); g.strokeStyle = '#facc15'; g.lineWidth = 2.5; g.stroke(); g.beginPath(); for (let i = 0; i <= 16; i++) { const xx = x - 8 + i, yy = y - 6 * Math.sin(i / 16 * 2 * Math.PI); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); };
        const ph = (tA / PER) % 1, vinF = u => S.Vin > 0 ? Math.sin(2 * Math.PI * u) : 0;
        const voutF = u => { if (!wav || wav.vpp < 1e-6) return 0; const k = Math.floor(((u % 1) + 1) % 1 * wav.vout.length) % wav.vout.length; return wav.vout[k] / (wav.vpp / 2); };
        if (CE) {
          wire(g, [B, [470, 345], [400, 345]]); srcCircle(380, 345); wire(g, [[362, 345], [330, 345]]); battery(g, V, 330, 345, 290, 345, npn, 'VBB'); wire(g, [[290, 345], [220, 345]]);
          wire(g, [E, [220, 420]]); junction(g, 220, 345);
          wire(g, [C, [780, 225]]); resistor(g, 780, 225, 780, 300); battery(g, V, 780, 330, 780, 370, npn, 'VCC'); wire(g, [[780, 300], [780, 330]]); wire(g, [[780, 370], [780, 420], [220, 420]]); ground(g, 220, 420);
          t(g, 'الباعث مؤرض (مشترك)', 300, 440, { s: 12, c: '#cbd5e1' });
          spark(g, 40, 320, 130, 50, vinF, '#facc15', ph); t(g, 'الإشارة الداخلة', 105, 384, { s: 12, c: '#facc15' });
        } else {
          wire(g, [E, [220, 270]]); srcCircle(220, 288); wire(g, [[220, 306], [220, 330]]); battery(g, V, 220, 330, 220, 370, !npn, 'VEE'); wire(g, [[220, 370], [220, 420], [470, 420]]);
          wire(g, [B, [470, 420]]); ground(g, 470, 420);
          wire(g, [C, [780, 225]]); resistor(g, 780, 225, 780, 300); battery(g, V, 780, 330, 780, 370, npn, 'VCC'); wire(g, [[780, 300], [780, 330]]); wire(g, [[780, 370], [780, 420], [470, 420]]);
          t(g, 'القاعدة مؤرضة (مشتركة)', 470, 448, { s: 12, c: '#cbd5e1' });
          spark(g, 40, 270, 130, 50, vinF, '#facc15', ph); t(g, 'الإشارة الداخلة', 105, 334, { s: 12, c: '#facc15' });
        }
        t(g, 'RC', 752, 262, { s: 13, c: '#fbbf24', dir: 'ltr' });
        spark(g, 830, 230, 140, 54, voutF, '#4ade80', ph); t(g, 'الإشارة الخارجة', 900, 298, { s: 12, c: '#4ade80' });
        t(g, CE ? 'بطور معاكس 180°' : 'بالطور نفسه', 900, 316, { s: 12, c: CE ? '#fca5a5' : '#86efac' });
        if (o.sat) t(g, 'إشباع!', 585, 100, { s: 15, c: '#f87171' }); else if (o.IC < 1e-7) t(g, 'قطع', 585, 100, { s: 15, c: '#94a3b8' });
        t(g, `VCE = ${(s * o.VCE).toFixed(2)} V`, 900, 360, { s: 13, c: '#c4b5fd', dir: 'ltr' });
        });
        const o0 = wav.o0;
        M.IB.textContent = (o.IB * 1e6).toFixed(2); M.IC.textContent = (o.IC * 1000).toFixed(3); M.IE.textContent = (o.IE * 1000).toFixed(3);
        M.al.textContent = o0.IE > 0 ? (o0.IC / o0.IE).toFixed(4) : '—'; M.be.textContent = o0.IB > 0 ? (o0.IC / o0.IB).toFixed(1) : '—';
        M.AV.textContent = wav.AV.toFixed(0); M.G.textContent = (wav.AV * wav.Ai).toFixed(0); M.ph.textContent = CE ? '180°' : '0°';
        M.rin.textContent = isFinite(wav.rin) ? si(wav.rin, 'Ω', 1) : '∞';
        api.cap(caption(o));
        const P = H.plot(G0, { x0: 0, x1: 2, y0: -1.3, y1: 1.3, xl: 't / T', yl: 'إشارة (مُطبَّعة)', xt: [0.5, 1, 1.5] });
        const n = wav.vout.length;
        P.g.strokeStyle = '#facc15'; P.g.lineWidth = 2; P.g.beginPath(); for (let i = 0; i <= 2 * n; i++) { const u = i / n, y = S.Vin > 0 ? Math.sin(2 * Math.PI * u) : 0; i ? P.g.lineTo(P.X(u), P.Y(y)) : P.g.moveTo(P.X(0), P.Y(y)); } P.g.stroke();
        P.g.strokeStyle = '#4ade80'; P.g.lineWidth = 2.5; P.g.beginPath(); for (let i = 0; i <= 2 * n; i++) { const y = wav.vpp > 1e-6 ? wav.vout[i % n] / (wav.vpp / 2) : 0; i ? P.g.lineTo(P.X(i / n), P.Y(y)) : P.g.moveTo(P.X(0), P.Y(y)); } P.g.stroke();
        const cu = (tA / PER) % 2; P.g.strokeStyle = 'rgba(255,255,255,.5)'; P.g.beginPath(); P.g.moveTo(P.X(cu), P.Y(-1.3)); P.g.lineTo(P.X(cu), P.Y(1.3)); P.g.stroke();
        H.text(P.g, `vin ±${S.Vin.toFixed(1)} mV`, P.X(0.05), P.Y(-1.15), { s: 10, c: '#facc15', a: 'left', dir: 'ltr' });
        H.text(P.g, `vout ±${(wav.vpp / 2).toFixed(2)} V`, P.X(1.95), P.Y(-1.15), { s: 10, c: '#4ade80', a: 'right', dir: 'ltr' });
      },
    };
  }

  const MAKERS = { bands, rect, led, solar, photodiode, zener, trans };
  PHYS.register('elec', {
    title: 'مختبر إلكترونيات الحالة الصلبة', sub: 'حزم الطاقة، المقومات، الثنائيات الخاصة، والترانزستور',
    modes: [['bands', 'حزم الطاقة'], ['rect', 'المقوِّم'], ['led', 'الثنائي الباعث للضوء'], ['solar', 'الخلية الشمسية'], ['photodiode', 'الثنائي المتحسس للضوء'], ['zener', 'ثنائي زينر'], ['trans', 'الترانزستور']],
    create(api, ui, mode, pre) { return (MAKERS[mode] || bands)(api, ui, pre || {}); },
  });
})();
// Atomic spectra & lasers (chapter 8). Real models:
//  bohr    : E_n = −13.6 Z²/n² eV, r_n = 0.0529 n²/Z nm, hf = |E_f − E_i|, λ = hc/ΔE (hc = 1239.84 eV·nm)
//  spectra : Planck B(λ,T) for hot solids, tabulated emission lines (H, Na, Hg, He), absorption = continuum × (1 − depth·lines)
//  xray    : Kramers' continuum I(λ) ∝ i Z (1/λmin − 1/λ)/λ² × window, λmin = hc/eV, characteristic K/L lines above edge energy
//  compton : Δλ = (h/mc)(1 − cosθ), E' = E/(1 + (E/mc²)(1 − cosθ)), cot φ = (1 + E/mc²) tan(θ/2)
//  laser   : 3/4-level rate equations with cavity photon number q (gain K·q·ΔN, loss q/τc, spontaneous seed)
//  boltz   : thermal hopping with detailed balance ⇒ N2/N1 = exp(−ΔE/kT); optional optical pumping via a metastable level
(function () {
  const H = PHYS.H, HC = 1239.84, KB = 8.617e-5, MEC2 = 511.0, LC = 2.426; // LC = h/mc in pm
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function sci(x, d = 2) {
    if (!isFinite(x)) return '—'; if (x === 0) return '0';
    const e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (e >= -2 && e <= 3) return x.toFixed(Math.max(0, d - e));
    return m.toFixed(d) + '×10' + String(e).split('').map(c => SUP[c]).join('');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  function capH(api) { const c = api.view.querySelector('.ph-cap'); return c && c.style.display !== 'none' ? c.offsetHeight + 16 : 10; }
  // slider on a log scale
  function logSlider(ui, label, min, max, val, fmt, on) {
    const L0 = Math.log10(min), L1 = Math.log10(max), toV = s => Math.pow(10, L0 + (L1 - L0) * s / 1000);
    const s = ui.slider(label, 0, 1000, 1, Math.round((Math.log10(clamp(val, min, max)) - L0) / (L1 - L0) * 1000), x => fmt(toV(x)), x => on(toV(x)));
    const exact = v => { s.el.querySelector('b').textContent = fmt(v); on(v); };
    exact(val);
    return { set(v) { s.set(Math.round((Math.log10(clamp(v, min, max)) - L0) / (L1 - L0) * 1000)); exact(v); }, el: s.el };
  }
  function region(nm) { return nm < 10 ? 'أشعة سينية' : nm < 380 ? 'فوق البنفسجية' : nm <= 750 ? 'مرئية' : 'تحت الحمراء'; }
  function panelBox(g, x, y, w, h) { g.save(); H.rr(g, x, y, w, h, 10); g.fillStyle = 'rgba(8,12,30,.72)'; g.fill(); g.strokeStyle = '#2c3870'; g.lineWidth = 1; g.stroke(); g.restore(); }
  function wave(g, x, y, ang, lamPx, col, len = 30, amp = 5) { // photon wave packet
    g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = col; g.lineWidth = 2; g.shadowColor = col; g.shadowBlur = 8; g.beginPath();
    const k = 2 * Math.PI / Math.max(3, lamPx);
    for (let i = -len; i <= len; i += 1) { const a = Math.exp(-i * i / (len * len / 2.5)) * amp, yy = a * Math.sin(k * i); i === -len ? g.moveTo(i, yy) : g.lineTo(i, yy); }
    g.stroke(); g.restore();
  }
  function dot(g, x, y, r, col, glow) { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = col; if (glow) { g.shadowColor = col; g.shadowBlur = glow; } g.fill(); g.restore(); }

  // ======================================================================= BOHR
  const SERIES = { 1: 'لايمان', 2: 'بالمر', 3: 'باشن', 4: 'براكت', 5: 'فوند', 6: 'همفريز' };
  const ZN = { 1: 'الهيدروجين H', 2: 'أيون الهيليوم He⁺', 3: 'أيون الليثيوم Li²⁺' };
  function bohr(api, ui, pre) {
    const S = { Z: clamp(pre.Z | 0 || 1, 1, 3), nf: clamp(pre.n_from | 0 || 3, 1, 7), nt: clamp(pre.n_to | 0 || 2, 1, 8) };
    if (pre.n_from == null && pre.n_to == null) { S.nf = 3; S.nt = 2; }
    const E = n => n >= 8 ? 0 : -13.6 * S.Z * S.Z / (n * n);
    const rnm = n => 0.0529 * n * n / S.Z;
    const nm = () => { const d = Math.abs(E(S.nt) - E(S.nf)); return d > 0 ? HC / d : Infinity; };
    const nLow = () => Math.min(S.nf, S.nt);
    let ph = 'orbit', t = 0, ang = 0, phot = null, eR = 0, cyc = 0, flash = 0;
    const reset = () => { ph = 'orbit'; t = 0; phot = null; flash = 0; };
    ui.slider('العدد الذري Z (أيون شبيه بالهيدروجين)', 1, 3, 1, S.Z, v => 'Z = ' + v, v => { S.Z = v; reset(); });
    const sFr = ui.slider('المستوى الابتدائي n_i (قبل الانتقال)', 1, 7, 1, S.nf, v => 'n = ' + v, v => { S.nf = v; reset(); });
    const sTo = ui.slider('المستوى النهائي n_f (بعد الانتقال)', 1, 8, 1, S.nt, v => v >= 8 ? 'n = ∞ (تأيّن)' : 'n = ' + v, v => { S.nt = v; reset(); });
    const r = ui.row();
    ui.button(r, '⬇ انبعاث (3→2)', '', () => { sFr.set(3); sTo.set(2); });
    ui.button(r, '⬆ امتصاص (1→3)', '', () => { sFr.set(1); sTo.set(3); });
    const G = ui.graph();
    const M = ui.meters([['Ei', 'E_i (eV)'], ['Ef', 'E_f (eV)'], ['dE', 'طاقة الفوتون hf (eV)'], ['L', 'الطول الموجي λ (nm)'], ['F', 'التردد f (Hz)'], ['R', 'نصف قطر المدار r_i (nm)'], ['S', 'السلسلة / المنطقة', 1]]);
    ui.note('<b>السؤال الوزاري:</b> طاقة الفوتون المنبعث أو الممتص <b>hf = E_f − E_i</b>. السلاسل تُسمى بالمستوى الذي يهبط إليه الإلكترون: لايمان (n=1، فوق بنفسجية)، بالمر (n=2، مرئية)، باشن وبراكت وفوند (n=3،4،5، تحت حمراء). أقصر طول موجي في السلسلة عند الهبوط من n=∞ (حد السلسلة).');

    function caption() {
      const em = S.nt < S.nf, d = Math.abs(E(S.nt) - E(S.nf)), lam = nm();
      if (S.nt === S.nf) return 'المستويان متساويان: الإلكترون يبقى في مداره المستقر <b>دون أن يشع طاقة</b> (فرضية بور). اختر مستوى نهائياً مختلفاً لرؤية الانتقال.';
      if (S.nt >= 8) return `فوتون طاقته <b>${(-E(S.nf)).toFixed(2)} eV</b> أو أكثر يحرر الإلكترون من المستوى n=${S.nf}، فتتأين الذرة (يصل إلى n = ∞ حيث E = 0). طاقة التأين من المستوى الأرضي = <b>${(13.6 * S.Z * S.Z).toFixed(1)} eV</b>.`;
      if (em) return `الإلكترون يهبط من n=${S.nf} إلى n=${S.nt} فتفقد الذرة <b>${d.toFixed(2)} eV</b> تظهر فوتوناً طوله الموجي <b>${lam < 1e4 ? lam.toFixed(1) : sci(lam)} nm</b> (${region(lam)}) — خط من <b>سلسلة ${SERIES[S.nt] || ('n=' + S.nt)}</b>. الذرة لا تشع وهي في مدار ثابت، بل عند الانتقال فقط.`;
      return `يُمتص الفوتون فقط إذا كانت طاقته تساوي <b>تماماً</b> فرق الطاقة <b>${d.toFixed(2)} eV</b>، فيقفز الإلكترون من n=${S.nf} إلى n=${S.nt} وتصبح الذرة <b>متهيجة</b>، ثم تعود إلى الاستقرار باعثةً فوتوناً أو أكثر.`;
    }
    return {
      step(dt) {
        t += dt; cyc += dt; flash = Math.max(0, flash - dt);
        const n = ph === 'after' ? S.nt : S.nf, w = 2.6 * S.Z * S.Z / Math.pow(Math.min(n, 7), 3);
        ang += dt * Math.max(0.35, Math.min(5, w));
        const em = S.nt < S.nf;
        if (S.nt === S.nf) { ph = 'orbit'; return; }
        if (ph === 'orbit' && t > (em ? 1.4 : 0.6)) { ph = em ? 'jump' : 'incoming'; t = 0; if (!em) phot = { k: 0 }; }
        else if (ph === 'incoming') { phot.k = Math.min(1, t / 1.3); if (t > 1.3) { ph = 'jump'; t = 0; phot = null; flash = 0.4; } }
        else if (ph === 'jump' && t > 0.7) { ph = 'after'; t = 0; }
        else if (ph === 'after' && t > 2.8) { ph = 'orbit'; t = 0; phot = null; }
        if (em && ph === 'jump' && !phot) phot = { k: 0, out: true, a: ang };
        if (phot && phot.out) phot.k += dt / 2.4;
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const ch = capH(api), small = w < 640, top = 52, stripH = small ? 40 : 58, bot = h - ch - stripH - 50;
        // ---------- atom
        const ax = small ? w * 0.3 : w * 0.3, ay = top + (bot - top) / 2, Rmax = Math.max(40, Math.min(small ? w * 0.28 : w * 0.26, (bot - top) / 2 - 8));
        const nmax = Math.max(4, Math.min(7, Math.max(S.nf, Math.min(7, S.nt))));
        const R = n => n >= 8 ? Rmax * 1.25 : Rmax * (0.12 + 0.88 * (n * n - 1) / (nmax * nmax - 1));
        for (let n = 1; n <= nmax; n++) {
          g.beginPath(); g.arc(ax, ay, R(n), 0, 7); g.strokeStyle = n === S.nf || n === S.nt ? 'rgba(125,180,255,.75)' : 'rgba(125,150,220,.22)'; g.lineWidth = n === S.nf || n === S.nt ? 1.8 : 1; g.setLineDash(n === S.nt ? [5, 4] : []); g.stroke(); g.setLineDash([]);
          if (R(n) > 22 || n === 1) H.text(g, 'n=' + n, ax + R(n) * 0.71 + 4, ay - R(n) * 0.71 - 4, { s: 11, c: '#8ea2d8', dir: 'ltr', a: 'left' });
        }
        dot(g, ax, ay, 5 + 2 * S.Z, '#f87171', 12); H.text(g, '+' + (S.Z > 1 ? S.Z : ''), ax, ay, { s: 11, c: '#fff', dir: 'ltr' });
        // electron position
        let er; const em = S.nt < S.nf;
        if (ph === 'jump') { const k = Math.min(1, t / 0.7); er = lerp(R(S.nf), R(S.nt), k * k * (3 - 2 * k)); }
        else er = ph === 'after' ? R(S.nt) : R(S.nf);
        if (S.nt >= 8 && ph === 'after') er = R(8) + t * 60;
        const ex = ax + er * Math.cos(ang), ey = ay + er * Math.sin(ang);
        if (flash > 0) { g.beginPath(); g.arc(ex, ey, 6 + (0.4 - flash) * 50, 0, 7); g.strokeStyle = `rgba(250,204,21,${flash * 2})`; g.lineWidth = 2; g.stroke(); }
        if (er < Math.max(w, h)) { dot(g, ex, ey, 6, '#38bdf8', 12); H.text(g, '−', ex, ey - 0.5, { s: 11, c: '#012' }); }
        const lam = nm(), col = H.wlColor(Math.min(lam, 900)), lpx = clamp(4 + 14 * Math.log10(Math.max(1, lam / 30)), 4, 40);
        if (phot && !phot.out) { // incoming photon heading to electron
          const sx = 18, sy = ay - Rmax * 0.4, k = phot.k, px = lerp(sx, ex, k), py = lerp(sy, ey, k);
          wave(g, px, py, Math.atan2(ey - sy, ex - sx), lpx, col);
          H.text(g, `hf = ${Math.abs(E(S.nt) - E(S.nf)).toFixed(2)} eV`, px, py - 18, { s: 12, c: '#fde68a', dir: 'ltr' });
        }
        if (phot && phot.out) {
          const d0 = R(S.nf), dd = d0 + phot.k * Math.max(w, h) * 0.6, px = ax + dd * Math.cos(phot.a), py = ay + dd * Math.sin(phot.a);
          wave(g, px, py, phot.a, lpx, col); if (phot.k < 0.5) H.text(g, `λ = ${lam < 1e4 ? lam.toFixed(1) : sci(lam)} nm`, px, py - 18, { s: 12, c: '#fde68a', dir: 'ltr' });
        }
        if (small) H.text(g, ZN[S.Z], 8, 20, { s: 12, c: '#9fb0e8', a: 'left', dir: 'rtl' });
        else H.text(g, ZN[S.Z] + ' — المدارات ليست بمقياس رسم: r_n = n²·r₁/Z', ax, Math.max(18, ay - Rmax - 18), { s: 12, c: '#9fb0e8' });
        // ---------- energy level diagram
        const dx0 = small ? w * 0.6 : w * 0.58, dx1 = small ? w - 8 : w - 40, dy0 = top + 6, dy1 = bot;
        panelBox(g, dx0 - 6, dy0 - 6, dx1 - dx0 + 12, dy1 - dy0 + 16);
        const E1 = E(1), Ymap = e => dy1 - (e - E1) / (0 - E1) * (dy1 - dy0 - 22);
        const lx0 = dx0 + (small ? 40 : 70), lx1 = dx1 - 6;
        for (let n = 1; n <= 8; n++) {
          const y = Ymap(E(n)), hl = n === S.nf || n === S.nt;
          g.strokeStyle = hl ? '#e2e8f0' : 'rgba(160,175,230,.5)'; g.lineWidth = hl ? 2.2 : 1; g.beginPath(); g.moveTo(lx0, y); g.lineTo(lx1, y); g.stroke();
          if (n <= 4 || n === 8 || hl) {
            H.text(g, n >= 8 ? 'n=∞' : 'n=' + n, lx0 - 4, y, { s: 11, c: hl ? '#fff' : '#9fb0e8', a: 'right', dir: 'ltr' });
            if (!small || n <= 2 || hl) H.text(g, E(n).toFixed(2), lx0 - (small ? 4 : 40), y + (small ? 11 : 0), { s: 10.5, c: '#7f8bbd', a: 'right', dir: 'ltr' });
          }
        }
        H.text(g, 'E (eV)', dx0 + 2, dy0 + 2, { s: 11, c: '#aab6e8', a: 'left', dir: 'ltr' });
        // faint other lines of same series
        const lo = nLow(), nSer = Math.min(8, 6);
        for (let k = lo + 1; k <= 8; k++) {
          const x = lerp(lx0 + 10, lx1 - 10, (k - lo - 1) / Math.max(1, 8 - lo - 1));
          g.strokeStyle = 'rgba(160,175,230,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, Ymap(E(k))); g.lineTo(x, Ymap(E(lo))); g.stroke();
        }
        const xa = (lx0 + lx1) / 2, yA = Ymap(E(S.nf)), yB = Ymap(E(S.nt));
        H.arrow(g, xa, yA, xa, yB, col === 'rgb(170,120,255)' ? '#c4b5fd' : col, 3.5, 11);
        if (ph === 'jump') { g.beginPath(); g.arc(xa, lerp(yA, yB, Math.min(1, t / 0.7)), 6, 0, 7); g.fillStyle = '#38bdf8'; g.fill(); }
        H.text(g, (em ? 'انبعاث ' : 'امتصاص ') + Math.abs(E(S.nt) - E(S.nf)).toFixed(2) + ' eV', xa + 8, (yA + yB) / 2, { s: 12, c: '#fde68a', a: 'left' });
        void nSer;
        // ---------- spectrum strip (log λ) for current series
        const sx0 = 14, sx1 = w - 14, sy = h - ch - stripH - 18, lmin = 5, lmaxS = 1e4;
        const LX = l => sx0 + (Math.log10(l) - Math.log10(lmin)) / (Math.log10(lmaxS) - Math.log10(lmin)) * (sx1 - sx0);
        g.fillStyle = '#05070f'; g.fillRect(sx0, sy, sx1 - sx0, stripH);
        for (let x = Math.ceil(LX(380)); x < LX(750); x++) { g.fillStyle = H.wlColor(Math.pow(10, Math.log10(lmin) + (x - sx0) / (sx1 - sx0) * (Math.log10(lmaxS) - Math.log10(lmin)))); g.globalAlpha = 0.18; g.fillRect(x, sy, 1, stripH); }
        g.globalAlpha = 1;
        const lineAt = (l, c, wd, a) => { if (l < lmin || l > lmaxS) return; g.globalAlpha = a; g.fillStyle = c; g.fillRect(LX(l) - wd / 2, sy + 2, wd, stripH - 4); g.globalAlpha = 1; };
        for (let k = lo + 1; k <= 40; k++) { const l = HC / (E(k) - E(lo)); lineAt(l, l >= 380 && l <= 750 ? H.wlColor(l) : '#9aa6d6', 1.5, 0.55); }
        const lim = HC / (-E(lo)); g.strokeStyle = '#f87171'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(LX(lim), sy - 4); g.lineTo(LX(lim), sy + stripH); g.stroke(); g.setLineDash([]);
        if (S.nt < 8) { lineAt(lam, lam >= 380 && lam <= 750 ? H.wlColor(lam) : '#fde68a', 4, 1); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.strokeRect(LX(lam) - 4, sy, 8, stripH); }
        [10, 100, 1000, 10000].forEach(l => H.text(g, l + ' nm', Math.min(LX(l), sx1 - 22), sy + stripH + 9, { s: 10.5, c: '#7f8bbd', dir: 'ltr' }));
        H.text(g, 'فوق بنفسجية', LX(small ? 60 : 110), sy + stripH - 9, { s: 11, c: '#c4b5fd' }); H.text(g, 'مرئية', LX(540), sy + stripH - 9, { s: 11, c: '#86efac' }); H.text(g, 'تحت حمراء', LX(3000), sy + stripH - 9, { s: 11, c: '#fca5a5' });
        H.text(g, 'خطوط سلسلة ' + (SERIES[lo] || 'n=' + lo) + (small ? '' : ' — المؤطر: الانتقال الحالي، المتقطع: حد السلسلة'), sx0, sy - 8, { s: 11, c: '#e2e8f0', a: 'left', dir: 'rtl' });
        // ---------- meters
        const d = Math.abs(E(S.nt) - E(S.nf));
        M.Ei.textContent = E(S.nf).toFixed(3); M.Ef.textContent = E(S.nt).toFixed(3); M.dE.textContent = d.toFixed(3);
        M.L.textContent = lam < 1e5 ? lam.toFixed(1) : sci(lam); M.F.textContent = sci(d / 4.1357e-15); M.R.textContent = rnm(S.nf).toFixed(4);
        M.S.textContent = (S.nt >= 8 ? 'تأيّن' : SERIES[lo] || ('n=' + lo)) + ' / ' + (S.nt >= 8 ? '—' : region(lam));
        api.cap(caption());
        // ---------- graph: λ of the series lines vs upper n
        const ups = []; for (let k = lo + 1; k <= lo + 7; k++) ups.push([k, HC / (E(k) - E(lo))]);
        const ymax = ups[0][1] * 1.1;
        const P = H.plot(G, { x0: lo, x1: lo + 7.5, y0: 0, y1: ymax, xl: 'n العلوي', yl: 'λ (nm) — سلسلة ' + (SERIES[lo] || ''), xt: ups.map(u => u[0]) });
        P.g.strokeStyle = '#f87171'; P.g.setLineDash([4, 4]); P.g.beginPath(); P.g.moveTo(P.X(lo), P.Y(lim)); P.g.lineTo(P.X(lo + 7.5), P.Y(lim)); P.g.stroke(); P.g.setLineDash([]);
        H.text(P.g, 'حد السلسلة ' + lim.toFixed(0) + ' nm', P.X(lo + 5.5), P.Y(lim) + 10, { s: 10.5, c: '#fca5a5' });
        P.g.strokeStyle = '#7fb2ff'; P.g.lineWidth = 1.5; P.g.beginPath(); ups.forEach(([k, l], i) => i ? P.g.lineTo(P.X(k), P.Y(l)) : P.g.moveTo(P.X(k), P.Y(l))); P.g.stroke();
        const up = Math.max(S.nf, S.nt);
        ups.forEach(([k, l]) => { P.g.fillStyle = k === up && S.nt < 8 ? '#facc15' : '#7fb2ff'; P.g.beginPath(); P.g.arc(P.X(k), P.Y(l), k === up ? 6 : 3.5, 0, 7); P.g.fill(); });
      },
    };
  }

  // ======================================================================= SPECTRA
  const LINES = { // nm, relative intensity
    H: [[656.3, 1], [486.1, .45], [434.0, .25], [410.2, .15], [397.0, .08]],
    Na: [[589.0, 1], [589.6, .95], [568.8, .12], [498.3, .08], [615.4, .07], [616.1, .07], [515.3, .05]],
    Hg: [[404.7, .5], [407.8, .15], [435.8, 1], [491.6, .08], [546.1, .9], [577.0, .45], [579.1, .5]],
    He: [[388.9, .3], [447.1, .45], [471.3, .15], [492.2, .2], [501.6, .35], [587.6, 1], [667.8, .4], [706.5, .3]],
  };
  const ELN = { H: 'الهيدروجين', Na: 'الصوديوم', Hg: 'الزئبق', He: 'الهيليوم' };
  function planck(l, T) { const x = 1.4388e7 / (l * T); return x > 700 ? 0 : 1 / (Math.pow(l / 500, 5) * (Math.exp(x) - 1)); }
  function spectra(api, ui, pre) {
    const S = { kind: ['cont', 'emis', 'abs'].includes(pre.kind) ? pre.kind : 'cont', el: LINES[pre.el] ? pre.el : 'H', T: pre.T || 0, V: pre.V ?? 3 };
    if (!S.T) S.T = S.kind === 'abs' ? 5800 : 3000;
    const Bref = planck(500, 6000) * 1.05;
    function Iat(l) { // spectral intensity seen on screen (relative to a 6000 K blackbody)
      if (S.kind === 'emis') { if (S.V < 1) return 0; let s = 0; for (const [c, a] of LINES[S.el]) s += a * Math.exp(-Math.pow((l - c) / 0.9, 2)); return s * Math.min(1, (S.V - 1) / 2) * 1.0; }
      let b = planck(l, S.T) / Bref;
      if (S.kind === 'abs') b *= trans(l);
      return b;
    }
    function trans(l) { let tr = 1; for (const [c, a] of LINES[S.el]) tr *= 1 - depth(a) * Math.exp(-Math.pow((l - c) / 1.1, 2)); return tr; }
    function depth(a) { return 0.95 * Math.min(1, 0.4 + a); }
    const view = l => S.kind === 'abs' ? bright(planck(l, S.T) / Bref) * trans(l) : bright(Iat(l));
    const bright = v => v <= 0 ? 0 : clamp(1 + Math.log10(v) / 4.5, 0, 1);
    let cdf = [], tot = 0;
    function rebuild() { cdf = []; tot = 0; for (let l = 380; l <= 750; l++) { const base = S.kind === 'abs' ? planck(l, S.T) / Bref : Iat(l); tot += Math.max(0, base); cdf.push([l, tot]); } }
    const sample = () => { const u = Math.random() * tot; for (const [l, c] of cdf) if (c >= u) return l; return 600; };
    const ps = []; let acc = 0, tt = 0;
    ui.select('نوع الطيف', [['cont', 'مستمر: جسم صلب متوهج'], ['emis', 'خطي (انبعاث): غاز متوهج'], ['abs', 'امتصاص: ضوء أبيض خلال غاز بارد']], S.kind, k => { S.kind = k; if (sT) { sT.set(k === 'abs' ? 5800 : 3000); show(); } rebuild(); });
    ui.select('العنصر الغازي', Object.keys(LINES).map(k => [k, ELN[k] + ' (' + k + ')']), S.el, k => { S.el = k; rebuild(); });
    var sT = ui.slider('درجة حرارة المصدر المتوهج T', 800, 7000, 50, S.T, v => v + ' K', v => { S.T = v; rebuild(); });
    const sV = ui.slider('فرق جهد أنبوبة التفريغ', 0, 5, 0.1, S.V, v => v.toFixed(1) + ' kV', v => { S.V = v; rebuild(); });
    function show() { sT.el.style.display = S.kind === 'emis' ? 'none' : ''; sV.el.style.display = S.kind === 'emis' ? '' : 'none'; }
    show(); rebuild();
    const G = ui.graph();
    const M = ui.meters([['K', 'نوع الطيف', 1], ['T', 'T (K)'], ['W', 'λ القمة (Wien) nm'], ['N', 'خطوط مرئية'], ['S', 'أقوى خط (nm)']]);
    ui.note('<b>السؤال الوزاري:</b> يمتص الغاز البارد من الطيف المستمر <b>نفس الأطوال الموجية التي يبعثها لو كان متوهجاً</b>؛ لذا تقع الخطوط المعتمة في طيف الامتصاص في مواضع الخطوط البراقة لطيف انبعاث العنصر نفسه (خطوط فرانهوفر في طيف الشمس). الأجسام الصلبة المتوهجة تعطي طيفاً مستمراً.');
    function caption() {
      if (S.kind === 'cont') return `جسم صلب متوهج عند <b>${S.T} K</b> يبعث <b>طيفاً مستمراً</b> يحتوي جميع الأطوال الموجية. كلما ارتفعت درجة الحرارة زادت الشدة وانزاحت قمة الإشعاع نحو الأطوال القصيرة (λ_max = ${(2.898e6 / S.T).toFixed(0)} nm)${S.T < 1800 ? '، ولذلك يبدو الجسم <b>أحمر خافتاً</b>' : ''}.`;
      if (S.kind === 'emis') return S.V < 1 ? 'فرق الجهد غير كافٍ لحدوث التفريغ الكهربائي في الغاز، فلا تتهيج الذرات ولا يظهر طيف.' : `غاز <b>${ELN[S.el]}</b> المتوهج في أنبوبة التفريغ يعطي <b>طيفاً خطياً براقاً</b>: خطوط ملونة على أرضية سوداء، ولكل عنصر خطوطه المميزة (بصمته الطيفية) لأن مستويات طاقة ذراته محددة.`;
      return `ضوء أبيض (${S.T} K) يمر خلال بخار <b>${ELN[S.el]}</b> غير المتوهج، فتمتص ذراته الفوتونات التي طاقتها تساوي فروق مستوياتها ثم تعيد بعثها <b>في جميع الاتجاهات</b>، فتقل الشدة في اتجاه المطياف وتظهر <b>خطوط معتمة</b> على طيف مستمر.`;
    }
    let geo;
    return {
      step(dt) {
        tt += dt;
        const rate = S.kind === 'emis' ? (S.V < 1 ? 0 : 26 * Math.min(1, (S.V - 1) / 2)) : 30 * clamp(tot / 220, 0.05, 1);
        acc += dt * rate; while (acc > 1) { acc--; ps.push({ l: sample(), s: 0, st: 0, dy: (Math.random() - .5) }); }
        for (let i = ps.length - 1; i >= 0; i--) {
          const p = ps[i]; p.s += dt * (p.st === 2 ? 0.9 : 0.55);
          if (S.kind === 'abs' && p.st === 0 && p.s > 0.22) { // crossing the gas cell
            const a = 1 - trans(p.l);
            if (Math.random() < a) { p.st = 2; p.s = 0; p.ang = Math.random() * 6.283; }
            else p.st = 1;
          }
          if (p.s > 1 || (p.st === 2 && p.s > 0.6)) ps.splice(i, 1);
        }
        if (ps.length > 400) ps.splice(0, ps.length - 400);
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const ch = capH(api), small = w < 640, top = 50, stripH = small ? 54 : 72, sy = h - ch - stripH - 28, ay = top + (sy - top - 30) * 0.45;
        const xs = w * (small ? 0.09 : 0.07), xcell = w * 0.24, xslit = w * 0.36, xlens = w * 0.43, xpr = w * 0.55, xscr = w * (small ? 0.9 : 0.82);
        const scrH = Math.min(sy - top - 40, 220), yScr = l => ay - scrH / 2 + (l - 380) / 370 * scrH;
        geo = { xs, xpr };
        // source
        if (S.kind === 'emis') {
          g.save(); H.rr(g, xs - 14, ay - 60, 28, 120, 12); g.fillStyle = S.V >= 1 ? 'rgba(255,180,220,.25)' : 'rgba(150,160,200,.12)'; g.fill(); g.strokeStyle = '#a5b4fc'; g.stroke();
          if (S.V >= 1) { const c = H.wlColor(LINES[S.el].reduce((a, b) => b[1] > a[1] ? b : a)[0]); g.globalAlpha = 0.35 + 0.4 * Math.min(1, (S.V - 1) / 2) + 0.05 * Math.sin(tt * 30); g.fillStyle = c; g.shadowColor = c; g.shadowBlur = 25; g.fillRect(xs - 8, ay - 50, 16, 100); }
          g.restore(); H.text(g, 'أنبوبة تفريغ', xs, ay + 76, { s: 12, c: '#cbd5ff' }); H.text(g, S.el, xs, ay - 72, { s: 13, c: '#fde68a', dir: 'ltr' });
        } else {
          const b = bright(planck(600, S.T) / Bref), c = `rgb(255,${Math.round(clamp((S.T - 900) / 5000, 0, 1) * 220 + 30)},${Math.round(clamp((S.T - 2500) / 4000, 0, 1) * 220)})`;
          g.save(); g.beginPath(); g.arc(xs, ay, 26, 0, 7); g.fillStyle = 'rgba(200,210,255,.08)'; g.fill(); g.strokeStyle = '#a5b4fc'; g.stroke();
          g.strokeStyle = c; g.globalAlpha = 0.2 + 0.8 * b; g.shadowColor = c; g.shadowBlur = 30 * b; g.lineWidth = 3; g.beginPath();
          for (let i = 0; i <= 24; i++) { const x = xs - 12 + i, y = ay + 5 * Math.sin(i * 1.3); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
          H.text(g, 'فتيلة صلبة متوهجة', xs, ay + 42, { s: 12, c: '#cbd5ff' });
        }
        if (S.kind === 'abs') { g.save(); H.rr(g, xcell - 26, ay - 34, 52, 68, 8); g.fillStyle = 'rgba(120,200,255,.12)'; g.fill(); g.strokeStyle = '#7dd3fc'; g.stroke(); g.restore(); H.text(g, 'بخار ' + S.el + ' بارد', xcell, ay - 46, { s: 12, c: '#7dd3fc' }); }
        // slit + lens + prism
        g.fillStyle = '#94a3b8'; g.fillRect(xslit - 3, ay - 50, 6, 44); g.fillRect(xslit - 3, ay + 6, 6, 44); H.text(g, 'شق', xslit, ay + 64, { s: 12, c: '#cbd5ff' });
        g.save(); g.beginPath(); g.ellipse(xlens, ay, 7, 34, 0, 0, 7); g.fillStyle = 'rgba(160,200,255,.25)'; g.fill(); g.strokeStyle = '#93c5fd'; g.stroke(); g.restore();
        const pr = small ? 34 : 46; g.save(); g.beginPath(); g.moveTo(xpr, ay - pr); g.lineTo(xpr + pr * 0.9, ay + pr * 0.7); g.lineTo(xpr - pr * 0.9, ay + pr * 0.7); g.closePath(); g.fillStyle = 'rgba(180,210,255,.18)'; g.fill(); g.strokeStyle = '#bfdbfe'; g.lineWidth = 1.5; g.stroke(); g.restore();
        H.text(g, 'موشور', xpr, ay + pr * 0.7 + 14, { s: 12, c: '#cbd5ff' });
        // white beam to prism
        if (S.kind !== 'emis' || S.V >= 1) { g.save(); g.globalAlpha = 0.18; g.strokeStyle = S.kind === 'emis' ? '#f0abfc' : '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(xs + 26, ay); g.lineTo(xpr, ay); g.stroke(); g.restore(); }
        // dispersed fan to screen
        for (let l = 380; l <= 750; l += 6) { const b = view(l); if (b <= 0.02) continue; g.strokeStyle = H.wlColor(l); g.globalAlpha = 0.12 * b; g.lineWidth = 2; g.beginPath(); g.moveTo(xpr + 6, ay); g.lineTo(xscr, yScr(l)); g.stroke(); }
        g.globalAlpha = 1;
        // screen
        g.fillStyle = '#04060d'; g.fillRect(xscr, ay - scrH / 2, 14, scrH);
        for (let y = 0; y < scrH; y++) { const l = 380 + y / scrH * 370, b = view(l); if (b <= 0) continue; g.fillStyle = H.wlColor(l); g.globalAlpha = b; g.fillRect(xscr, ay - scrH / 2 + y, 14, 1); }
        g.globalAlpha = 1; H.text(g, 'شاشة', xscr + 7, ay + scrH / 2 + 14, { s: 12, c: '#cbd5ff' });
        // photons
        for (const p of ps) {
          let x, y; const c = H.wlColor(p.l);
          if (p.st === 2) { x = xcell + Math.cos(p.ang) * p.s * 140; y = ay + Math.sin(p.ang) * p.s * 140; }
          else if (p.s < 0.55) { const k = p.s / 0.55; x = lerp(xs + 26, xpr, k); y = ay + p.dy * 8 * (1 - k); }
          else { const k = (p.s - 0.55) / 0.45; x = lerp(xpr + 6, xscr, k); y = lerp(ay, yScr(p.l), k); }
          dot(g, x, y, 2.6, c, 6);
        }
        // spectroscope view
        const sx0 = 20, sx1 = w - 20, LX = l => sx0 + (l - 380) / 370 * (sx1 - sx0);
        g.fillStyle = '#000'; g.fillRect(sx0, sy, sx1 - sx0, stripH);
        for (let x = sx0; x < sx1; x++) { const l = 380 + (x - sx0) / (sx1 - sx0) * 370, b = view(l); if (b <= 0) continue; g.fillStyle = H.wlColor(l); g.globalAlpha = b; g.fillRect(x, sy, 1, stripH); }
        g.globalAlpha = 1; g.strokeStyle = '#3346a0'; g.strokeRect(sx0, sy, sx1 - sx0, stripH);
        for (let l = 400; l <= 750; l += 50) { g.fillStyle = '#7f8bbd'; g.fillRect(LX(l), sy + stripH, 1, 5); H.text(g, String(l), LX(l), sy + stripH + 13, { s: 10.5, c: '#7f8bbd', dir: 'ltr' }); }
        H.text(g, 'ما يُرى في المطياف (λ nm)', (sx0 + sx1) / 2, sy - 10, { s: 12, c: '#aab6e8' });
        // meters
        const vis = LINES[S.el].filter(q => q[0] >= 380 && q[0] <= 750), strong = vis.reduce((a, b) => b[1] > a[1] ? b : a);
        M.K.textContent = S.kind === 'cont' ? 'مستمر' : S.kind === 'emis' ? 'خطي براق' : 'امتصاص خطي';
        M.T.textContent = S.kind === 'emis' ? '—' : String(S.T); M.W.textContent = S.kind === 'emis' ? '—' : (2.898e6 / S.T).toFixed(0);
        M.N.textContent = S.kind === 'cont' ? '—' : String(vis.length); M.S.textContent = S.kind === 'cont' ? '—' : strong[0].toFixed(1);
        api.cap(caption());
        // graph
        const ys = []; let ym = 0; for (let l = 350; l <= 800; l += 1) { const v = S.kind === 'emis' ? Iat(l) : Iat(l); ys.push([l, v]); ym = Math.max(ym, v); }
        if (S.kind !== 'emis') ym = Math.max(ym, planck(Math.max(350, Math.min(800, 2.898e6 / S.T)), S.T) / Bref);
        const P = H.plot(G, { x0: 350, x1: 800, y0: 0, y1: Math.max(1e-6, ym * 1.12), xl: 'λ (nm)', yl: 'الشدة (نسبية)', xt: [400, 500, 600, 700] });
        if (S.kind === 'abs') { P.g.strokeStyle = 'rgba(255,255,255,.3)'; P.g.setLineDash([4, 4]); P.g.beginPath(); for (let l = 350; l <= 800; l += 4) { const v = planck(l, S.T) / Bref; l === 350 ? P.g.moveTo(P.X(l), P.Y(v)) : P.g.lineTo(P.X(l), P.Y(v)); } P.g.stroke(); P.g.setLineDash([]); }
        for (let i = 1; i < ys.length; i++) { const [l, v] = ys[i]; P.g.strokeStyle = H.wlColor(l); P.g.lineWidth = 2; P.g.beginPath(); P.g.moveTo(P.X(ys[i - 1][0]), P.Y(ys[i - 1][1])); P.g.lineTo(P.X(l), P.Y(v)); P.g.stroke(); }
        void geo;
      },
    };
  }

  // ======================================================================= X-RAY
  const TGT = { // Z, K-edge keV, Kα keV, Kβ keV, L-edge, Lα, Lβ
    W: { n: 'تنكستن W (Z=74)', Z: 74, K: 69.5, a: 59.3, b: 67.2, L: 10.2, la: 8.40, lb: 9.67 },
    Mo: { n: 'موليبدنيوم Mo (Z=42)', Z: 42, K: 20.0, a: 17.48, b: 19.61 },
    Cu: { n: 'نحاس Cu (Z=29)', Z: 29, K: 8.98, a: 8.05, b: 8.90 },
  };
  function xray(api, ui, pre) {
    const S = { V: clamp(pre.V ?? 35, 5, 120), I: clamp(pre.I ?? 20, 1, 50), tg: TGT[pre.target] ? pre.target : 'Mo', on: true };
    const T = () => TGT[S.tg], lmin = () => HC / (S.V * 1000);
    const win = l => Math.exp(-148 * l * l * l);
    const brem = (l, V = S.V, i = S.I) => { const lm = HC / (V * 1000); return l <= lm ? 0 : i * T().Z * (1 / lm - 1 / l) / (l * l) * win(l) * 1e-4; };
    const bremPeak = (V, i) => { let m = 0; const lm = HC / (V * 1000); for (let k = 1; k < 200; k++) m = Math.max(m, brem(lm * (1 + k * 0.03), V, i)); return m; };
    function lines() { // [λ nm, peak height, name]
      const t = T(), out = [];
      if (S.V > t.K) { const U = S.V / t.K, ref = bremPeak(2 * t.K, S.I) * 2.5 * Math.pow(U - 1, 1.6); out.push([HC / (t.a * 1000), ref, 'Kα'], [HC / (t.b * 1000), ref * 0.22, 'Kβ']); }
      if (t.L && S.V > t.L) { const U = S.V / t.L, ref = bremPeak(2 * t.L, S.I) * 0.9 * Math.pow(U - 1, 1.2); out.push([HC / (t.la * 1000), ref * win(HC / (t.la * 1000)), 'Lα'], [HC / (t.lb * 1000), ref * 0.5 * win(HC / (t.lb * 1000)), 'Lβ']); }
      return out;
    }
    const spec = l => { let s = brem(l); for (const [c, a] of lines()) s += a * Math.exp(-Math.pow((l - c) / 0.0012, 2)); return s; };
    const el = [], xr = []; let acc = 0, Ta = 300, tt = 0;
    const rb = ui.row();
    const bOn = ui.button(rb, '', '', () => { S.on = !S.on; syncB(); });
    ui.button(rb, '🎯 Kα تظهر عند…', 'gold', () => sV.set(Math.min(120, Math.ceil(T().K * 1.25))));
    function syncB() { bOn.textContent = S.on ? '⏻ أطفئ الأنبوبة' : '⏻ شغّل الأنبوبة'; bOn.className = 'ph-btn ' + (S.on ? 'warn' : 'go'); }
    syncB();
    const sV = ui.slider('فرق الجهد بين القطبين V', 5, 120, 0.5, S.V, v => v.toFixed(1) + ' kV', v => { S.V = v; });
    ui.slider('تيار الأنبوبة (تسخين الفتيلة) I', 1, 50, 1, S.I, v => v + ' mA', v => { S.I = v; });
    ui.select('مادة الهدف', Object.keys(TGT).map(k => [k, TGT[k].n]), S.tg, k => { S.tg = k; });
    const G = ui.graph();
    const M = ui.meters([['L', 'λ_min (nm)'], ['F', 'f_max (Hz)'], ['K', 'KE_max (keV)'], ['v', 'v_max (m/s)'], ['P', 'القدرة V·I (W)'], ['e', 'كفاءة الأشعة السينية %'], ['C', 'الخطوط المميزة (nm)', 1]]);
    ui.note('<b>السؤال الوزاري:</b> eV = KE_max = hf_max ⇒ <b>λ_min = hc/eV</b>، فأقصر طول موجي يعتمد على <b>فرق الجهد فقط</b> لا على مادة الهدف. أما <b>الخطوط المميزة</b> فتعتمد على <b>مادة الهدف</b> وتظهر فقط إذا كانت طاقة الإلكترون كافية لانتزاع إلكترون من مستوى داخلي (K). زيادة التيار تزيد <b>الشدة</b> فقط. يُصنع الهدف من التنكستن لارتفاع درجة انصهاره، لأن معظم الطاقة (≈99%) تتحول إلى حرارة.');
    function caption() {
      const t = T(); if (!S.on) return 'الأنبوبة مطفأة: الفتيلة باردة فلا تنبعث إلكترونات (الانبعاث الحراري)، ولا تتولد أشعة سينية.';
      const ls = lines(), k = S.V > t.K;
      let s = `الإلكترونات تتعجل بفرق جهد <b>${S.V.toFixed(1)} kV</b> فتكتسب طاقة ${S.V.toFixed(1)} keV، وعند تباطئها في الهدف تبعث <b>أشعة التوقف (طيف مستمر)</b> أقصر طول موجي فيه <b>λ_min = ${lmin().toFixed(4)} nm</b>. `;
      if (k) s += `ولأن eV أكبر من طاقة ربط المستوى K (${t.K} keV) تظهر <b>الخطوط المميزة Kα وKβ</b> للهدف.`;
      else if (ls.length) s += `الطاقة أقل من طاقة ربط K (${t.K} keV)، فلا تظهر خطوط K، لكن تظهر خطوط L للتنكستن.`;
      else s += `الطاقة أقل من طاقة ربط المستوى K للهدف (<b>${t.K} keV</b>) فلا تظهر الخطوط المميزة بعد — زد فرق الجهد.`;
      return s;
    }
    return {
      step(dt) {
        tt += dt;
        const P = S.on ? S.V * S.I : 0; Ta += dt * ((300 + P * 0.35) - Ta) * 0.4;
        if (S.on) { acc += dt * S.I * 1.4; while (acc > 1) { acc--; el.push({ s: 0, y: (Math.random() - .5) * 0.5 }); } }
        const sp = 0.25 + Math.sqrt(S.V / 120) * 1.5;
        for (let i = el.length - 1; i >= 0; i--) {
          const e = el[i]; e.s += dt * sp * (0.4 + e.s * 1.4); e.y *= (1 - dt * 2.5);
          if (e.s >= 1) {
            el.splice(i, 1);
            if (Math.random() < 0.15 + S.V / 200) { // sample photon energy from spectrum
              const ls = lines(); let tot = 0; const lm = lmin(); const pts = [];
              for (let k = 1; k < 60; k++) { const l = lm * (1 + k * 0.08); const v = brem(l); tot += v; pts.push([l, tot, '']); }
              for (const [c, a, n] of ls) { tot += a * 6; pts.push([c, tot, n]); }
              const u = Math.random() * tot; const pick = pts.find(p => p[1] >= u) || pts[pts.length - 1];
              xr.push({ k: 0, a: Math.PI / 2 + (Math.random() - .5) * 0.9, l: pick[0], n: pick[2] });
            }
          }
        }
        for (let i = xr.length - 1; i >= 0; i--) { xr[i].k += dt * 1.1; if (xr[i].k > 1) xr.splice(i, 1); }
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const ch = capH(api), small = w < 640, th = small ? 84 : 140, cx = w * (small ? 0.5 : 0.44), cy = (small ? 88 : 100) + th / 2;
        const tw = Math.min(w * (small ? 0.84 : 0.66), 680), x0 = cx - tw / 2, x1 = cx + tw / 2;
        const xc = x0 + tw * 0.16, xa = x1 - tw * 0.2;
        // tube
        g.save(); g.beginPath(); g.ellipse(cx, cy, tw / 2, th / 2, 0, 0, 7); g.fillStyle = 'rgba(160,190,255,.07)'; g.fill(); g.strokeStyle = 'rgba(180,200,255,.6)'; g.lineWidth = 2; g.stroke(); g.restore();
        H.text(g, 'أنبوبة كولج مفرغة', cx, cy + th / 2 - 14, { s: 12, c: '#9fb0e8' });
        // cathode filament
        const glow = S.on ? 0.3 + 0.7 * S.I / 50 : 0;
        g.fillStyle = '#64748b'; g.fillRect(x0 - 10, cy - 4, xc - x0 + 6, 8);
        g.save(); g.strokeStyle = S.on ? `rgb(255,${140 + 100 * glow | 0},60)` : '#777'; g.shadowColor = '#fb923c'; g.shadowBlur = 20 * glow; g.lineWidth = 3; g.beginPath();
        for (let i = 0; i <= 20; i++) { const y = cy - 14 + i * 1.4, x = xc + 5 * Math.sin(i * 1.6); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
        g.strokeStyle = '#94a3b8'; g.lineWidth = 3; g.beginPath(); g.moveTo(xc + 14, cy - 26); g.lineTo(xc + 4, cy - 26); g.lineTo(xc + 4, cy + 26); g.lineTo(xc + 14, cy + 26); g.stroke();
        H.text(g, 'الكاثود (فتيلة ساخنة)', xc - 6, cy + th / 2 + 14, { s: 12, c: '#cbd5ff' });
        // anode (copper block with target)
        const hot = clamp((Ta - 300) / 1800, 0, 1);
        g.fillStyle = '#b45309'; g.fillRect(xa, cy - 16, x1 + 14 - xa, 32);
        g.save(); g.beginPath(); g.moveTo(xa, cy - 22); g.lineTo(xa + 22, cy - 22); g.lineTo(xa + 22, cy + 22); g.lineTo(xa - 14, cy + 22); g.closePath();
        g.fillStyle = `rgb(${150 + 105 * hot | 0},${150 + 30 * hot | 0},${160 - 100 * hot | 0})`; g.shadowColor = '#f97316'; g.shadowBlur = 25 * hot; g.fill(); g.restore();
        H.text(g, 'الهدف ' + S.tg, xa + 4, cy - 32, { s: 12, c: '#fde68a', dir: 'ltr' }); H.text(g, 'الأنود', xa + 30, cy + th / 2 + 14, { s: 12, c: '#cbd5ff' });
        // electrons
        for (const e of el) { const x = lerp(xc + 14, xa - 6, e.s), y = cy + e.y * 30; dot(g, x, y, 3, '#38bdf8', 6); }
        if (S.on) H.arrow(g, cx - 40, cy - th / 2 + 16, cx + 40, cy - th / 2 + 16, '#38bdf8', 1.5, 7);
        if (S.on) H.text(g, 'إلكترونات معجلة', cx, cy - th / 2 + 30, { s: 11, c: '#7dd3fc' });
        const gx = 14, gw = w - 28, gy = cy + th / 2 + (small ? 34 : 56), gh = h - ch - gy - 10;
        // x-ray photons out of the window (downward)
        const wy = cy + th / 2; g.fillStyle = 'rgba(125,211,252,.3)'; g.fillRect(xa - 30, wy - 3, 40, 6); H.text(g, 'نافذة', xa - 54, wy + 2, { s: 11, c: '#7dd3fc' });
        for (const p of xr) {
          const d = p.k * Math.max(20, gy - cy - 6) / Math.max(0.3, Math.sin(p.a)), x = xa - 6 + Math.cos(p.a) * d, y = cy + Math.sin(p.a) * d;
          const col = p.n === 'Kα' ? '#facc15' : p.n === 'Kβ' ? '#fb923c' : p.n ? '#f472b6' : '#e0e7ff';
          wave(g, x, y, p.a, 3 + p.l * 40, col, 12, 3);
        }
        // circuit: HV supply
        const yb = cy - th / 2 - (small ? 24 : 34);
        g.strokeStyle = '#a5b4fc'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0 - 10, cy); g.lineTo(x0 - 24, cy); g.lineTo(x0 - 24, yb); g.lineTo(cx - 40, yb); g.moveTo(cx + 40, yb); g.lineTo(x1 + 28, yb); g.lineTo(x1 + 28, cy); g.lineTo(x1 + 14, cy); g.stroke();
        g.fillStyle = '#1e293b'; g.fillRect(cx - 40, yb - 13, 80, 26); g.strokeStyle = '#fde68a'; g.strokeRect(cx - 40, yb - 13, 80, 26);
        H.text(g, (S.on ? S.V.toFixed(1) : '0') + ' kV', cx, yb, { s: 13, c: '#fde68a', dir: 'ltr' }); H.text(g, '−', cx - 50, yb - 10, { s: 15, c: '#60a5fa' }); H.text(g, '+', cx + 50, yb - 10, { s: 15, c: '#f87171' });
        // energy text
        if (!small) H.text(g, `eV = ${S.V.toFixed(1)} keV  →  λmin = hc/eV = ${lmin().toFixed(4)} nm`, cx, cy + th / 2 + 34, { s: 13, c: '#86efac', dir: 'ltr' });
        // inset: spectrum also in canvas (large)
        if (gw > 160 && gh > 70) {
          panelBox(g, gx, gy, gw, gh);
          const ls = lines(), lx1 = Math.min(0.3, Math.max(4.5 * lmin(), 1.3 * HC / (T().a * 1000))), N = 140;
          let ym = bremPeak(S.V, 50) * 1.15;
          const X = l => gx + 10 + l / lx1 * (gw - 20), Y = v => gy + gh - 18 - Math.min(1.05, v / ym) * (gh - 36);
          g.strokeStyle = '#a5b4fc'; g.lineWidth = 2; g.beginPath();
          for (let i = 0; i <= N * 3; i++) { const l = lx1 * i / (N * 3); const v = S.on ? spec(l) : 0; i ? g.lineTo(X(l), Y(v)) : g.moveTo(X(l), Y(v)); } g.stroke();
          if (S.on) for (const [c, a, n] of ls) if (c < lx1) H.text(g, n, X(c), Math.max(gy + 10, Y(a) - 8), { s: 11, c: '#facc15', dir: 'ltr' });
          if (S.on) { g.strokeStyle = '#f87171'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X(lmin()), gy + 8); g.lineTo(X(lmin()), gy + gh - 18); g.stroke(); g.setLineDash([]); H.text(g, 'λmin', X(lmin()) + 3, gy + 30, { s: 11, c: '#fca5a5', a: 'left', dir: 'ltr' }); }
          H.text(g, 'λ (nm)', gx + gw - 8, gy + gh - 7, { s: 10.5, c: '#7f8bbd', a: 'right', dir: 'ltr' });
          const stp = lx1 > 0.15 ? 0.05 : lx1 > 0.06 ? 0.02 : 0.01;
          for (let l = stp; l < lx1 * 0.93; l += stp) { g.fillStyle = '#3b4680'; g.fillRect(X(l), gy + gh - 18, 1, 4); H.text(g, l.toFixed(2), X(l), gy + gh - 7, { s: 10, c: '#7f8bbd', dir: 'ltr' }); }
          H.text(g, 'طيف الأشعة السينية الخارجة: مستمر (التوقف) + خطوط مميزة', gx + gw / 2, gy + 12, { s: 11.5, c: '#aab6e8' });
        }
        // meters
        const lm = lmin(), ls = lines();
        M.L.textContent = lm.toFixed(4); M.F.textContent = sci(S.V * 1000 / 4.1357e-15); M.K.textContent = S.V.toFixed(1);
        M.v.textContent = sci(Math.sqrt(2 * S.V * 1000 * 1.602e-19 / 9.11e-31));
        M.P.textContent = S.on ? (S.V * S.I).toFixed(0) : '0'; M.e.textContent = (1.1e-9 * T().Z * S.V * 1000 * 100).toFixed(2);
        M.C.textContent = ls.length ? ls.map(q => q[2] + ' ' + q[0].toFixed(4)).join('  ') : 'لا توجد';
        api.cap(caption());
        // panel graph: λmin = hc/eV against V (hyperbola), with the K-line wavelength of the target
        const P = H.plot(G, { x0: 0, x1: 120, y0: 0, y1: 0.25, xl: 'V (kV)', yl: 'λmin (nm)', xt: [20, 40, 60, 80, 100] });
        P.g.strokeStyle = '#f87171'; P.g.lineWidth = 2; P.g.beginPath();
        for (let V = 5; V <= 120; V += 0.5) { const y = HC / (V * 1000); V === 5 ? P.g.moveTo(P.X(V), P.Y(Math.min(0.26, y))) : P.g.lineTo(P.X(V), P.Y(Math.min(0.26, y))); } P.g.stroke();
        const la = HC / (T().a * 1000); P.g.strokeStyle = '#facc15'; P.g.setLineDash([4, 4]); P.g.beginPath(); P.g.moveTo(P.X(0), P.Y(la)); P.g.lineTo(P.X(120), P.Y(la)); P.g.stroke();
        P.g.beginPath(); P.g.moveTo(P.X(T().K), P.Y(0)); P.g.lineTo(P.X(T().K), P.Y(0.25)); P.g.strokeStyle = 'rgba(250,204,21,.4)'; P.g.stroke(); P.g.setLineDash([]);
        H.text(P.g, 'Kα ' + S.tg + ' (ثابت)', P.X(95), P.Y(la) - 8, { s: 10, c: '#facc15' }); H.text(P.g, 'حافة K', P.X(T().K) + 4, P.Y(0.22), { s: 10, c: '#fde68a', a: 'left' });
        P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.V), P.Y(Math.min(0.25, lm)), 5, 0, 7); P.g.fill();
      },
    };
  }

  // ======================================================================= COMPTON
  function compton(api, ui, pre) {
    const S = { th: clamp(pre.angle ?? 90, 0, 180), E: clamp(pre.E ?? 17.5, 5, 1000) };
    const lam = () => HC / S.E;                   // pm  (E in keV ⇒ λ = 1239.84/E pm)
    const dl = (th = S.th) => LC * (1 - Math.cos(th * Math.PI / 180));
    const E2 = () => HC / (lam() + dl());
    const phi = () => { const t = S.th * Math.PI / 360; if (S.th <= 0.01) return 90; return Math.atan(1 / ((1 + S.E / MEC2) * Math.tan(t))) * 180 / Math.PI; };
    let ph = 'in', t = 0;
    ui.slider('زاوية الاستطارة θ', 0, 180, 1, S.th, v => v + '°', v => { S.th = v; });
    logSlider(ui, 'طاقة الفوتون الساقط E', 5, 1000, S.E, v => v.toFixed(v < 100 ? 1 : 0) + ' keV', v => { S.E = v; });
    const G = ui.graph();
    const M = ui.meters([['L', 'λ الساقط (pm)'], ['L2', "λ' المستطار (pm)"], ['D', 'Δλ (pm)'], ['E2', "E' (keV)"], ['K', 'KE الإلكترون (keV)'], ['P', 'زاوية ارتداد الإلكترون φ']]);
    ui.note('<b>السؤال الوزاري:</b> في تأثير كومبتن يتصادم فوتون الأشعة السينية مع إلكترون حر في هدف الكرافيت، فيفقد جزءاً من طاقته (يقل تردده ويزداد طوله الموجي) ويكتسب الإلكترون طاقة حركية. <b>Δλ = (h/mc)(1 − cosθ)</b> لا يعتمد على طاقة الفوتون ولا على مادة الهدف، وأعظمه عند θ = 180° ويساوي 2h/mc = 4.85 pm. الظاهرة تثبت <b>الطبيعة الجسيمية</b> للضوء (حفظ الطاقة والزخم).');
    function caption() {
      if (S.th === 0) return 'عند θ = 0 لا يحدث تصادم فعلي: الفوتون يستمر بالطول الموجي نفسه (Δλ = 0).';
      const pc = dl() / lam() * 100;
      return `الفوتون (${S.E.toFixed(1)} keV) يتصادم مع إلكترون حر فيستطير بزاوية <b>${S.th}°</b> وطوله الموجي يزداد بمقدار <b>Δλ = ${dl().toFixed(3)} pm</b> (${pc < 1 ? pc.toFixed(2) : pc.toFixed(1)}% من λ)، ويرتد الإلكترون بطاقة <b>${(S.E - E2()).toFixed(2)} keV</b> بزاوية ${phi().toFixed(1)}°. ${pc < 3 ? 'التغير النسبي صغير لأن λ الساقط كبير مقارنة بـ h/mc؛ لذا تُستعمل الأشعة السينية وأشعة كاما.' : ''}`;
    }
    return {
      step(dt) { t += dt; if (ph === 'in' && t > 1.2) { ph = 'out'; t = 0; } else if (ph === 'out' && t > 2.2) { ph = 'pause'; t = 0; } else if (ph === 'pause' && t > 0.5) { ph = 'in'; t = 0; } },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const ch = capH(api), small = w < 640, cx = w * (small ? 0.5 : 0.42), cy = 50 + (h - ch - 60) * (small ? 0.42 : 0.45), L = Math.min(cx - 20, (h - ch - 60) * 0.45, 330);
        const th = S.th * Math.PI / 180, fi = phi() * Math.PI / 180;
        // graphite block
        g.save(); g.fillStyle = 'rgba(100,116,139,.18)'; g.fillRect(cx - 22, cy - 30, 44, 60); g.restore(); H.text(g, 'هدف كرافيت', cx, cy + 44, { s: 11, c: '#94a3b8' });
        // reference lines
        g.setLineDash([4, 5]); g.strokeStyle = 'rgba(160,175,230,.35)'; g.beginPath(); g.moveTo(cx - L, cy); g.lineTo(cx + L, cy); g.stroke(); g.setLineDash([]);
        g.strokeStyle = 'rgba(250,204,21,.5)'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + L * Math.cos(th), cy - L * Math.sin(th)); g.stroke();
        g.strokeStyle = 'rgba(56,189,248,.5)'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + L * 0.8 * Math.cos(fi), cy + L * 0.8 * Math.sin(fi)); g.stroke();
        g.strokeStyle = '#facc15'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 40, -th, 0); g.stroke(); H.text(g, 'θ=' + S.th + '°', cx + 52 * Math.cos(th / 2), cy - 52 * Math.sin(th / 2) - 4, { s: 12, c: '#facc15', dir: 'ltr' });
        if (S.th > 0) { g.strokeStyle = '#38bdf8'; g.beginPath(); g.arc(cx, cy, 30, 0, fi); g.stroke(); H.text(g, 'φ=' + phi().toFixed(0) + '°', cx + 46 * Math.cos(fi / 2), cy + 46 * Math.sin(fi / 2) + 6, { s: 12, c: '#7dd3fc', dir: 'ltr' }); }
        // detector
        const dx = cx + (L + 8) * Math.cos(th), dy = cy - (L + 8) * Math.sin(th);
        g.save(); g.translate(dx, dy); g.rotate(-th); g.fillStyle = '#334155'; g.fillRect(-4, -16, 24, 32); g.strokeStyle = '#94a3b8'; g.strokeRect(-4, -16, 24, 32); g.restore();
        H.text(g, 'كاشف', dx + 10 * Math.cos(th), dy - 10 * Math.sin(th) - 26, { s: 11, c: '#cbd5ff' });
        // photon visuals
        const l0 = lam(), l1 = l0 + dl(), base = 9, lp0 = base, lp1 = base * l1 / l0, col0 = '#c4b5fd', col1 = l1 / l0 > 1.15 ? '#fb923c' : '#e9d5ff';
        if (ph === 'in') { const k = t / 1.2, x = lerp(cx - L, cx, k); wave(g, x, cy, 0, lp0, col0, 34, 7); dot(g, cx, cy, 6, '#38bdf8', 10); H.text(g, `λ = ${l0.toFixed(2)} pm`, x, cy - 22, { s: 12, c: col0, dir: 'ltr' }); }
        else {
          const k = ph === 'out' ? Math.min(1, t / 2.0) : 1, d = k * L;
          if (ph === 'out') { wave(g, cx + d * Math.cos(th), cy - d * Math.sin(th), -th, lp1, col1, 34, 7); H.text(g, `λ' = ${l1.toFixed(2)} pm`, cx + d * Math.cos(th), cy - d * Math.sin(th) - 22, { s: 12, c: col1, dir: 'ltr' }); }
          const ke = S.E - E2(), de = S.th > 0 ? k * L * 0.8 * Math.min(1, 0.35 + Math.sqrt(ke / S.E)) : 0;
          dot(g, cx + de * Math.cos(fi), cy + de * Math.sin(fi), 6, '#38bdf8', 10);
          if (ph === 'out' && S.th > 0) H.text(g, `KE = ${ke.toFixed(2)} keV`, cx + de * Math.cos(fi) + 8, cy + de * Math.sin(fi) + 18, { s: 12, c: '#7dd3fc', dir: 'ltr' });
        }
        // momentum triangle
        const bw = small ? w - 20 : Math.min(300, w * 0.26), bh = small ? 0 : 160, bx = w - bw - 14, by = h - ch - bh - 14;
        if (!small && by > 60) {
          panelBox(g, bx, by, bw, bh); H.text(g, 'حفظ الزخم: p = p\' + pₑ', bx + bw / 2, by + 14, { s: 12, c: '#aab6e8' });
          const p0 = S.E, p1x = E2() * Math.cos(th), p1y = E2() * Math.sin(th), xmn = Math.min(0, p1x);
          const s = Math.min((bw - 50) / (p0 - xmn), (bh - 50) / Math.max(1e-9, p1y)), ox = bx + 25 - xmn * s, oy = by + bh - 22;
          H.arrow(g, ox, oy, ox + p0 * s, oy, '#c4b5fd', 2.5, 9);
          H.arrow(g, ox, oy, ox + p1x * s, oy - p1y * s, '#facc15', 2, 8);
          if (S.th > 0) H.arrow(g, ox + p1x * s, oy - p1y * s, ox + p0 * s, oy, '#38bdf8', 2, 8);
          H.text(g, 'p', ox + p0 * s / 2, oy + 12, { s: 12, c: '#c4b5fd', dir: 'ltr' }); H.text(g, "p'", ox + p1x * s / 2 - 8, oy - p1y * s / 2 - 8, { s: 12, c: '#facc15', dir: 'ltr' });
          if (S.th > 0) H.text(g, 'pₑ', ox + (p1x + p0) * s / 2 + 12, oy - p1y * s / 2 + 4, { s: 12, c: '#7dd3fc', dir: 'ltr' });
        }
        H.text(g, `Δλ = (h/mc)(1 − cosθ) = ${LC} × (1 − cos${S.th}°) = ${dl().toFixed(3)} pm`, small ? w / 2 : cx, small ? h - ch - 10 : 22, { s: small ? 11 : 13, c: '#86efac', dir: 'ltr' });
        M.L.textContent = l0.toFixed(3); M.L2.textContent = l1.toFixed(3); M.D.textContent = dl().toFixed(3); M.E2.textContent = E2().toFixed(2);
        M.K.textContent = (S.E - E2()).toFixed(3); M.P.textContent = S.th > 0 ? phi().toFixed(1) + '°' : '—';
        api.cap(caption());
        const P = H.plot(G, { x0: 0, x1: 180, y0: 0, y1: 5.4, xl: 'θ (°)', yl: 'Δλ (pm)', xt: [45, 90, 135, 180] });
        P.g.strokeStyle = '#facc15'; P.g.lineWidth = 2.2; P.g.beginPath(); for (let a = 0; a <= 180; a += 2) { const v = dl(a); a ? P.g.lineTo(P.X(a), P.Y(v)) : P.g.moveTo(P.X(a), P.Y(v)); } P.g.stroke();
        P.g.strokeStyle = 'rgba(255,255,255,.3)'; P.g.setLineDash([3, 4]); P.g.beginPath(); P.g.moveTo(P.X(0), P.Y(LC)); P.g.lineTo(P.X(180), P.Y(LC)); P.g.stroke(); P.g.setLineDash([]);
        H.text(P.g, 'h/mc', P.X(20), P.Y(LC) - 8, { s: 10, c: '#aab6e8', dir: 'ltr' });
        P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.th), P.Y(dl()), 5, 0, 7); P.g.fill();
      },
    };
  }

  // ======================================================================= LASER
  const LT = {
    ruby: { n: 'ليزر الياقوت (حالة صلبة، 3 مستويات)', lv: 3, nm: 694.3, W: 6, A: 1, K: 40, pump: 'ضخ بصري (مصباح وميضي)' },
    hene: { n: 'ليزر الهيليوم–نيون (غازي، 4 مستويات)', lv: 4, nm: 632.8, W: 1.6, A: 1, K: 40, pump: 'ضخ كهربائي (تفريغ في الغاز)' },
    semi: { n: 'ليزر شبه الموصل (ثنائي)', lv: 4, nm: 650, W: 2.2, A: 1.4, K: 40, pump: 'ضخ بتيار كهربائي أمامي' },
    dye: { n: 'ليزر الصبغة (سائل، طول موجي متغير)', lv: 4, nm: 590, W: 4, A: 3, K: 40, pump: 'ضخ بصري بليزر آخر' },
  };
  function laser(api, ui, pre) {
    const S = { type: LT[pre.type] ? pre.type : 'ruby', pump: clamp(pre.pump ?? 60, 0, 100), mir: pre.mirrors !== false, dyeNm: 590 };
    const P0 = () => LT[S.type];
    let n = [1, 0, 0, 0], q = 0, hist = [], ht = 0, simT = 0;
    const F = 60, BETA = 0.003;
    const tauC = () => S.mir ? 0.25 : 0.004;
    const nmL = () => S.type === 'dye' ? S.dyeNm : P0().nm;
    const up = () => P0().lv === 3 ? n[1] : n[2], lowL = () => P0().lv === 3 ? n[0] : n[1];
    const thresholdPump = () => { const d = 1 / (P0().K * tauC()), A = P0().A; let nu; if (P0().lv === 3) { nu = (1 + d) / 2; } else nu = d; if (nu >= 1) return Infinity; return A * nu / (1 - nu) / P0().W * 100; };
    function integrate(T) {
      const p = P0(), W = p.W * S.pump / 100, A = p.A, K = p.K, tc = tauC(), h = 0.0004;
      for (let s = 0; s < T / h; s++) {
        if (p.lv === 3) {
          const [n1, n2, n3] = n, st = K * q * (n2 - n1);
          const d3 = W * n1 - F * n3, d2 = F * n3 - A * n2 - st;
          n[2] = n3 + h * d3; n[1] = n2 + h * d2; n[0] = 1 - n[1] - n[2];
          q += h * (st + BETA * A * n2 - q / tc);
        } else {
          const [n1, n2, n3, n4] = n, st = K * q * (n3 - n2);
          const d4 = W * n1 - F * n4, d3 = F * n4 - A * n3 - st, d2 = A * n3 + st - F * n2;
          n[3] = n4 + h * d4; n[2] = n3 + h * d3; n[1] = n2 + h * d2; n[0] = 1 - n[1] - n[2] - n[3];
          q += h * (st + BETA * A * n3 - q / tc);
        }
        q = Math.max(0, q);
      }
    }
    const reset = () => { n = [1, 0, 0, 0]; q = 0; hist = []; simT = 0; };
    // visual particles
    const atoms = []; for (let i = 0; i < 110; i++) atoms.push({ u: (i + 0.5) / 110, x: Math.random(), y: Math.random(), ph: Math.random() * 6 });
    atoms.sort(() => Math.random() - .5);
    const sp = [], ax = []; let accS = 0;
    ui.select('نوع الليزر', Object.keys(LT).map(k => [k, LT[k].n]), S.type, k => { S.type = k; reset(); if (sD) sD.el.style.display = k === 'dye' ? '' : 'none'; });
    const sP = ui.slider('شدة الضخ', 0, 100, 1, S.pump, v => v + ' %', v => { S.pump = v; });
    var sD = ui.slider('الطول الموجي لليزر الصبغة (تنغيم)', 560, 640, 1, S.dyeNm, v => v + ' nm', v => { S.dyeNm = v; });
    sD.el.style.display = S.type === 'dye' ? '' : 'none';
    const r = ui.row();
    const bM = ui.button(r, '', '', () => { S.mir = !S.mir; syncM(); });
    ui.button(r, '↺ ابدأ من الاتزان', '', reset);
    function syncM() { bM.textContent = S.mir ? '🪞 أزل المرآتين' : '🪞 ركّب المرآتين'; bM.className = 'ph-btn ' + (S.mir ? 'on' : ''); }
    syncM();
    const G = ui.graph();
    const M = ui.meters([['U', 'الذرات في المستوى شبه المستقر %'], ['L', 'الذرات في المستوى الأسفل %'], ['D', 'التوزيع المعكوس ΔN %'], ['O', 'قدرة الخرج (نسبية)'], ['T', 'عتبة الضخ %'], ['W', 'λ الليزر (nm)']]);
    ui.note('<b>السؤال الوزاري:</b> شروط توليد الليزر: (1) <b>توزيع معكوس</b> (عدد الذرات في المستوى شبه المستقر أكبر منه في المستوى الأسفل) بوجود <b>مستوى شبه مستقر</b> عمره أطول نسبياً، (2) <b>ضخ</b> كافٍ، (3) <b>مرنان</b> (مرآتان متوازيتان إحداهما عاكسة كلياً والأخرى جزئياً) يعيد الفوتونات فيتضاعف الانبعاث المحفز. المنظومة رباعية المستوى تحتاج ضخاً أقل لأن مستواها الأسفل شبه فارغ. الفوتون المحفَّز مماثل للفوتون المحفِّز في الطور والتردد والاتجاه ⇒ ضوء متشاكه أحادي اللون.');
    function caption() {
      const thp = thresholdPump(), d = up() - lowL();
      if (S.pump === 0) return 'لا يوجد ضخ: معظم الذرات في المستوى الأرضي حسب توزيع بولتزمان، فلا يوجد توزيع معكوس ولا ليزر.';
      if (!S.mir) return `بدون مرنان (مرآتين) تخرج الفوتونات من الوسط الفعال بعد مرور واحد، فلا تتضاعف بالانبعاث المحفز بما يكفي: الضوء الخارج <b>انبعاث تلقائي</b> ضعيف غير متشاكه في جميع الاتجاهات، رغم ${d > 0 ? 'وجود توزيع معكوس' : 'الضخ'}.`;
      if (S.pump < thp) return `الضخ (${S.pump}%) أقل من <b>العتبة</b> (${thp.toFixed(0)}%): ${d <= 0 ? 'لم يتحقق التوزيع المعكوس بعد' : 'الربح بالانبعاث المحفز لا يعوض الخسائر'}، فيسود <b>الانبعاث التلقائي</b> العشوائي الاتجاه والطور.${P0().lv === 3 ? ' في المنظومة ثلاثية المستوى يجب ضخ أكثر من نصف الذرات من المستوى الأرضي.' : ''}`;
      return `<b>فوق العتبة</b>: تحقق التوزيع المعكوس (ΔN = ${(d * 100).toFixed(1)}%)، والفوتونات المنعكسة بين المرآتين تحفز ذرات المستوى شبه المستقر فتبعث فوتونات <b>مماثلة في التردد والطور والاتجاه</b>، فيتضخم الضوء ويخرج من المرآة نصف العاكسة <b>شعاع ليزر</b> (λ = ${nmL().toFixed(1)} nm). لاحظ أن ΔN يثبت عند قيمة العتبة.`;
    }
    return {
      step(dt) {
        integrate(dt); simT += dt; ht += dt;
        if (ht > 0.05) { ht = 0; hist.push([simT, up() - lowL(), q / tauC()]); if (hist.length > 300) hist.shift(); }
        // spontaneous photons (random directions)
        accS += dt * P0().A * up() * 40; while (accS > 1) { accS--; const a = atoms[(Math.random() * atoms.length) | 0]; const an = Math.random() * 6.283; sp.push({ x: a.x, y: a.y, vx: Math.cos(an), vy: Math.sin(an), t: 0 }); }
        for (let i = sp.length - 1; i >= 0; i--) { const s = sp[i]; s.t += dt; s.x += s.vx * dt * 0.5; s.y += s.vy * dt * 1.6; if (s.t > 1.2) sp.splice(i, 1); }
        // axial coherent photons count ∝ q
        const target = Math.round(Math.min(70, 140 * Math.sqrt(q)));
        while (ax.length < target) ax.push({ x: Math.random(), y: 0.2 + Math.random() * 0.6, d: Math.random() < .5 ? 1 : -1 });
        if (ax.length > target) ax.splice(0, ax.length - target);
        for (const p of ax) { p.x += p.d * dt * 1.4; if (p.x > 1) { p.x = 2 - p.x; p.d = -1; } if (p.x < 0) { p.x = -p.x; p.d = 1; } }
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const ch = capH(api), small = w < 640, p = P0(), col = H.wlColor(nmL());
        const cw = small ? w * 0.7 : Math.min(w * 0.55, 620), chh = small ? 74 : 110, cx0 = small ? 26 : 40, cy = 70 + chh / 2, cx1 = cx0 + cw;
        // pump source
        const pa = S.pump / 100;
        if (S.type === 'ruby') { g.save(); g.strokeStyle = `rgba(255,255,255,${0.12 + 0.45 * pa})`; g.shadowColor = '#fff'; g.shadowBlur = 18 * pa * (0.6 + 0.4 * Math.sin(simT * 40)); g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 120; i++) { const x = cx0 + 20 + i / 120 * (cw - 40), y = cy + (chh / 2 + 10) * Math.sin(i * 0.7); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); }
        // active medium
        g.save(); H.rr(g, cx0 + 10, cy - chh / 2, cw - 20, chh, S.type === 'hene' ? chh / 2 : 8);
        g.fillStyle = S.type === 'ruby' ? 'rgba(220,38,38,.28)' : S.type === 'hene' ? 'rgba(244,114,182,.12)' : S.type === 'dye' ? 'rgba(250,204,21,.18)' : 'rgba(148,163,184,.2)'; g.fill(); g.strokeStyle = '#a5b4fc'; g.stroke(); g.restore();
        if (S.type === 'semi') { g.fillStyle = 'rgba(96,165,250,.25)'; g.fillRect(cx0 + 10, cy - chh / 2, cw - 20, chh * 0.42); g.fillStyle = 'rgba(248,113,113,.25)'; g.fillRect(cx0 + 10, cy + chh * 0.08, cw - 20, chh * 0.42); H.text(g, 'p', cx0 + 24, cy - chh / 4, { s: 13, dir: 'ltr' }); H.text(g, 'n', cx0 + 24, cy + chh / 4, { s: 13, dir: 'ltr' }); }
        if (S.type === 'hene' && S.pump > 0) { g.fillStyle = '#94a3b8'; g.fillRect(cx0 + 40, cy - chh / 2 - 12, 10, 12); g.fillRect(cx1 - 50, cy - chh / 2 - 12, 10, 12); }
        if (S.type === 'dye' && S.pump > 0) { g.save(); g.globalAlpha = 0.3 + 0.5 * pa; g.strokeStyle = '#4ade80'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx0 + cw / 2 - 60, cy - chh / 2 - 40); g.lineTo(cx0 + cw / 2, cy); g.stroke(); g.restore(); H.text(g, 'ليزر الضخ', cx0 + cw / 2 - 70, cy - chh / 2 - 50, { s: 11, c: '#86efac' }); }
        H.text(g, p.pump, (cx0 + cx1) / 2, cy - chh / 2 - (S.type === 'ruby' ? 24 : 14), { s: 12, c: '#cbd5ff' });
        // atoms colored by level (fixed u ⇒ smooth population mapping)
        const cum = []; let c = 0; for (let i = 0; i < p.lv; i++) { c += n[i]; cum.push(c); }
        const lcol = p.lv === 3 ? ['#64748b', '#f97316', '#a855f7'] : ['#64748b', '#38bdf8', '#f97316', '#a855f7'];
        const upI = p.lv === 3 ? 1 : 2;
        for (const a of atoms) { let lv = cum.findIndex(v => a.u <= v); if (lv < 0) lv = 0; const x = cx0 + 22 + a.x * (cw - 44), y = cy - chh / 2 + 8 + a.y * (chh - 16); dot(g, x, y, 3.4, lcol[lv], lv === upI ? 8 : 0); }
        // spontaneous photons
        for (const s of sp) { const x = cx0 + 22 + s.x * (cw - 44), y = cy - chh / 2 + 8 + s.y * (chh - 16); if (x < cx0 - 30 || x > cx1 + 30 || y < cy - chh / 2 - 30 || y > cy + chh / 2 + 30) continue; g.globalAlpha = Math.max(0, 1 - s.t / 1.2); dot(g, x, y, 2, col, 4); g.globalAlpha = 1; }
        // coherent axial photons
        for (const a of ax) { const x = cx0 + 14 + a.x * (cw - 28), y = cy - chh / 2 + a.y * chh; wave(g, x, y, a.d > 0 ? 0 : Math.PI, 7, col, 9, 3); }
        // mirrors
        if (S.mir) { g.fillStyle = '#e2e8f0'; g.fillRect(cx0 - 6, cy - chh / 2 - 6, 8, chh + 12); g.fillStyle = 'rgba(226,232,240,.55)'; g.fillRect(cx1 - 2, cy - chh / 2 - 6, 8, chh + 12);
          H.text(g, 'مرآة عاكسة كلياً', cx0 + 30, cy + chh / 2 + 18, { s: 11, c: '#cbd5ff' }); H.text(g, 'مرآة عاكسة جزئياً', cx1 - 30, cy + chh / 2 + 18, { s: 11, c: '#cbd5ff' }); }
        else H.text(g, 'لا توجد مرآتان (لا مرنان)', (cx0 + cx1) / 2, cy + chh / 2 + 18, { s: 12, c: '#fca5a5' });
        // output beam
        const out = q / tauC() * (S.mir ? 1 : 0), ob = clamp(Math.sqrt(out / 3), 0, 1);
        if (ob > 0.03) { const bx1 = small ? w - 4 : Math.min(w - 4, cx1 + 260); g.save(); g.globalAlpha = 0.25 + 0.75 * ob; g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 18; g.lineWidth = 2 + 5 * ob; g.beginPath(); g.moveTo(cx1 + 6, cy); g.lineTo(bx1, cy); g.stroke(); g.restore();
          if (!small) H.text(g, 'شعاع ليزر متشاكه', cx1 + 120, cy - 16, { s: 12, c: '#fde68a' }); }
        // energy level diagram with population bars
        const top2 = cy + chh / 2 + 40, bh = h - ch - top2 - 12;
        if (bh > 90) {
          const dx0 = small ? 10 : 40, dw = small ? w - 20 : Math.min(560, w * 0.55);
          panelBox(g, dx0, top2, dw, bh);
          const E = p.lv === 3 ? [0, 0.62, 0.9] : [0, 0.2, 0.68, 0.9], Y = e => top2 + bh - 22 - e * (bh - 44);
          const nm = p.lv === 3 ? ['E1 أرضي', 'E2 شبه مستقر', 'E3 تهيج'] : ['E1 أرضي', 'E2', 'E3 شبه مستقر', 'E4 تهيج'];
          const lx0 = dx0 + 16, lx1 = dx0 + dw * 0.45, bx0 = dx0 + dw * 0.52, bmax = dw * 0.44;
          for (let i = 0; i < p.lv; i++) {
            const y = Y(E[i]); g.strokeStyle = lcol[i]; g.lineWidth = 2.5; g.beginPath(); g.moveTo(lx0, y); g.lineTo(lx1, y); g.stroke();
            H.text(g, nm[i], lx0 + 2, y - 9, { s: 11, c: '#cbd5ff', a: 'left' });
            g.fillStyle = lcol[i]; g.globalAlpha = 0.85; g.fillRect(bx0, y - 6, Math.max(1, n[i] * bmax), 12); g.globalAlpha = 1;
            H.text(g, (n[i] * 100).toFixed(1) + '%', bx0 + Math.max(1, n[i] * bmax) + 4, y, { s: 11, c: '#e2e8f0', a: 'left', dir: 'ltr' });
          }
          H.text(g, 'عدد الذرات N →', bx0 + bmax / 2, top2 + 12, { s: 11, c: '#aab6e8' });
          const xp = lx0 + (lx1 - lx0) * 0.18, top = p.lv - 1;
          if (S.pump > 0) H.arrow(g, xp, Y(0), xp, Y(E[top]), '#a855f7', 1 + 4 * pa, 9);
          H.text(g, 'ضخ', xp - 4, (Y(0) + Y(E[top])) / 2, { s: 11, c: '#d8b4fe', a: 'right' });
          const xf = lx0 + (lx1 - lx0) * 0.42; g.save(); g.setLineDash([3, 3]); H.arrow(g, xf, Y(E[top]), xf, Y(E[upI]), '#94a3b8', 1.5, 7); g.restore();
          if (p.lv === 4) { g.save(); g.setLineDash([3, 3]); H.arrow(g, xf, Y(E[1]), xf, Y(0), '#94a3b8', 1.5, 7); g.restore(); }
          const xl = lx0 + (lx1 - lx0) * 0.72, lasing = out > 0.05; H.arrow(g, xl, Y(E[upI]), xl, Y(E[upI - 1]), col, lasing ? 4 : 1.5, 9);
          H.text(g, lasing ? 'انبعاث محفز' : 'انبعاث تلقائي', xl + 6, (Y(E[upI]) + Y(E[upI - 1])) / 2, { s: 11, c: '#fde68a', a: 'left' });
        }
        // meters
        const d = up() - lowL(), thp = thresholdPump();
        M.U.textContent = (up() * 100).toFixed(1); M.L.textContent = (lowL() * 100).toFixed(1); M.D.textContent = (d * 100).toFixed(1);
        M.O.textContent = (out * 10).toFixed(2); M.T.textContent = isFinite(thp) && thp <= 100 ? thp.toFixed(0) : 'غير ممكنة'; M.W.textContent = nmL().toFixed(1);
        api.cap(caption());
        // graph: history of ΔN and output
        const tx1 = Math.max(10, simT), tx0 = tx1 - 10;
        const P = H.plot(G, { x0: tx0, x1: tx1, y0: -1, y1: 1, xl: 't (نسبي)', yl: 'ΔN (أزرق) ، الخرج (لون الليزر)', xt: [] });
        P.g.strokeStyle = '#7fb2ff'; P.g.lineWidth = 2; P.g.beginPath(); hist.forEach(([tt, dn], i) => i ? P.g.lineTo(P.X(tt), P.Y(dn)) : P.g.moveTo(P.X(tt), P.Y(dn))); P.g.stroke();
        P.g.strokeStyle = col; P.g.beginPath(); hist.forEach(([tt, , o], i) => { const v = Math.min(1, (S.mir ? o : 0) / 4); i ? P.g.lineTo(P.X(tt), P.Y(v)) : P.g.moveTo(P.X(tt), P.Y(v)); }); P.g.stroke();
      },
    };
  }

  // ======================================================================= BOLTZMANN
  function boltz(api, ui, pre) {
    const S = { T: clamp(pre.T ?? 300, 10, 50000), dE: clamp(pre.dE ?? 0.025, 0.001, 5), pump: false };
    const NA = 240, atoms = [];
    const x = () => S.dE / (KB * S.T), ratio = () => Math.exp(-x());
    const Z3 = () => 1 + ratio() + ratio() * ratio();
    function equil() { // place atoms per Boltzmann
      const r = ratio(), z = Z3(), p1 = 1 / z, p2 = r / z;
      atoms.length = 0; for (let i = 0; i < NA; i++) { const u = Math.random(); atoms.push({ lv: u < p1 ? 0 : u < p1 + p2 ? 1 : 2, x: 0, y: 0, init: false }); }
    }
    equil();
    const D2 = 1, D3 = 8, PUMP = 6;
    let hist = [], ht = 0, tt = 0;
    logSlider(ui, 'درجة الحرارة المطلقة T', 10, 50000, S.T, v => v < 1000 ? v.toFixed(0) + ' K' : (v / 1000).toFixed(1) + ' ×10³ K', v => { S.T = v; });
    logSlider(ui, 'فرق الطاقة ΔE = E2 − E1', 0.001, 5, S.dE, v => (v < 0.1 ? v.toFixed(4) : v.toFixed(2)) + ' eV', v => { S.dE = v; });
    const r = ui.row();
    const bP = ui.button(r, '', '', () => { S.pump = !S.pump; syncP(); });
    ui.button(r, '⚖ ضع في الاتزان', '', () => { S.pump = false; syncP(); equil(); });
    function syncP() { bP.textContent = S.pump ? '⏹ أوقف الضخ' : '⚡ شغّل الضخ'; bP.className = 'ph-btn ' + (S.pump ? 'warn' : 'gold'); }
    syncP();
    const G = ui.graph();
    const M = ui.meters([['kT', 'kT (eV)'], ['x', 'ΔE / kT'], ['R', 'N2/N1 (القانون)'], ['C', 'N2/N1 (العد)'], ['N1', 'N1 (ذرة)'], ['N2', 'N2 (ذرة)'], ['L', 'λ الموافق لـ ΔE', 1]]);
    ui.note('<b>السؤال الوزاري:</b> في الاتزان الحراري <b>N2/N1 = e^(−ΔE/kT)</b>، وهي دائماً أقل من 1 (عندما kT = ΔE تكون N2/N1 = e⁻¹ = 0.37)، فلا يتحقق التوزيع المعكوس بالتسخين مهما ارتفعت درجة الحرارة. التوزيع المعكوس (N2 > N1) يخالف توزيع بولتزمان ويحتاج إلى <b>ضخ</b> و<b>مستوى شبه مستقر</b> — شغّل الضخ وراقب. k = 8.62×10⁻⁵ eV/K.');
    const cnt = () => { const c = [0, 0, 0]; atoms.forEach(a => c[a.lv]++); return c; };
    function caption() {
      const c = cnt(), rr = ratio();
      if (S.pump) return c[1] > c[0] ? `<b>توزيع معكوس</b>: الضخ يرفع الذرات إلى E3 فتهبط سريعاً إلى E2 (شبه المستقر، عمره أطول) وتتجمع فيه، فأصبح <b>N2 > N1</b> — حالة غير متزنة تخالف توزيع بولتزمان، وهي أساس عمل الليزر.` : 'الضخ يعمل: الذرات تُرفع إلى E3 ثم تهبط سريعاً إلى E2 وتتجمع فيه... انتظر حتى يتحقق التوزيع المعكوس.';
      if (x() > 30) return `kT = ${(KB * S.T).toExponential(2)} eV صغيرة جداً مقارنة بـ ΔE = ${S.dE} eV، فـ N2/N1 ≈ ${rr.toExponential(1)}: <b>كل الذرات تقريباً في المستوى الأرضي</b>. لذلك لا تتهيج الذرات حرارياً إلى مستويات الطاقة الإلكترونية عند درجة حرارة الغرفة.`;
      return `اتزان حراري: الذرات تقفز بين المستويات بالتصادمات الحرارية، لكن الهبوط أكثر احتمالاً من الصعود، فـ <b>N2/N1 = e^(−${x().toFixed(2)}) = ${rr.toFixed(3)}</b> < 1. ارفع درجة الحرارة: تقترب النسبة من 1 لكنها <b>لا تتجاوزه أبداً</b>.`;
    }
    return {
      step(dt) {
        tt += dt; const r1 = ratio();
        for (const a of atoms) {
          const u = Math.random();
          if (a.lv === 0) { const pu = 1 - Math.exp(-(D2 * r1 + (S.pump ? PUMP : 0)) * dt); if (u < pu) a.lv = S.pump && Math.random() < PUMP / (PUMP + D2 * r1) ? 2 : 1; }
          else if (a.lv === 1) { const pd = 1 - Math.exp(-D2 * dt), pu = 1 - Math.exp(-D3 * r1 * dt); if (u < pd) a.lv = 0; else if (u < pd + pu) a.lv = 2; }
          else { if (u < 1 - Math.exp(-D3 * dt)) a.lv = 1; }
        }
        ht += dt; if (ht > 0.1) { ht = 0; const c = cnt(); hist.push([tt, c[0] ? c[1] / c[0] : 3]); if (hist.length > 200) hist.shift(); }
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const ch = capH(api), small = w < 640, top = 52, bot = h - ch - 18;
        const lw = small ? w - 20 : w * 0.58, lx0 = 14, Ytop = top + 20, Ybot = bot - 20;
        // levels: E1, E2 = ΔE, E3 = 2ΔE (equal spacing)
        const Y = [Ybot, (Ybot + Ytop) / 2 + 10, Ytop + 20];
        const c = cnt(), slot = [0, 0, 0], per = Math.floor((lw - 70) / 9);
        panelBox(g, lx0 - 4, top - 6, lw + 8, bot - top + 2);
        for (let i = 0; i < 3; i++) { g.strokeStyle = ['#94a3b8', '#f97316', '#a855f7'][i]; g.lineWidth = 2; g.beginPath(); g.moveTo(lx0 + 52, Y[i]); g.lineTo(lx0 + lw - 8, Y[i]); g.stroke(); H.text(g, 'E' + (i + 1), lx0 + 30, Y[i], { s: 13, c: '#e2e8f0', dir: 'ltr' }); H.text(g, 'N' + (i + 1) + '=' + c[i], lx0 + 30, Y[i] + 15, { s: 10.5, c: '#94a3b8', dir: 'ltr' }); }
        H.text(g, 'ΔE', lx0 + 12, (Y[0] + Y[1]) / 2, { s: 11, c: '#fde68a', dir: 'ltr' });
        for (const a of atoms) {
          const k = slot[a.lv]++, col = k % per, row = Math.floor(k / per);
          const tx = lx0 + 62 + col * 9, ty = Y[a.lv] - 6 - row * 8;
          if (!a.init) { a.x = tx; a.y = ty; a.init = true; } a.x += (tx - a.x) * 0.25; a.y += (ty - a.y) * 0.25;
          if (a.y > top - 4) dot(g, a.x, a.y, 3.2, ['#cbd5e1', '#fb923c', '#c084fc'][a.lv], a.lv ? 5 : 0);
        }
        if (S.pump) H.arrow(g, lx0 + lw - 22, Y[0], lx0 + lw - 22, Y[2], '#a855f7', 3, 9);
        // bar chart (book fig. 31 / 34)
        if (!small) {
          const bx = lx0 + lw + 24, bw = w - bx - 20, bh0 = top + 50, bh1 = bot - 10;
          if (bw > 150) {
            panelBox(g, bx, bh0, bw, bh1 - bh0);
            H.text(g, 'الطاقة – عدد الذرات', bx + bw / 2, bh0 + 14, { s: 12, c: '#aab6e8' });
            const Yb = [bh1 - 30, (bh1 + bh0) / 2 + 10, bh0 + 50], mx = Math.max(...c, NA / Z3(), 1);
            for (let i = 0; i < 3; i++) { g.fillStyle = ['#94a3b8', '#f97316', '#a855f7'][i]; g.fillRect(bx + 40, Yb[i] - 9, (bw - 90) * c[i] / mx, 18); H.text(g, 'E' + (i + 1), bx + 20, Yb[i], { s: 12, dir: 'ltr' }); }
            // theoretical Boltzmann curve N ∝ e^(−E/kT)
            const z = Z3(); g.strokeStyle = '#fde68a'; g.setLineDash([4, 3]); g.lineWidth = 1.5; g.beginPath();
            for (let i = 0; i <= 40; i++) { const e = i / 20, yy = lerp(Yb[0], Yb[1], e), nn = Math.exp(-e * x()) / z * NA; const xx = bx + 40 + (bw - 90) * nn / mx; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
            g.stroke(); g.setLineDash([]); H.text(g, 'منحنى بولتزمان', bx + bw - 50, bh1 - 10, { s: 11, c: '#fde68a' });
            if (c[1] > c[0]) H.text(g, 'توزيع معكوس!', bx + bw / 2, Yb[1] - 24, { s: 13, c: '#f87171' });
          }
        }
        H.text(g, `N2/N1 = e^(−ΔE/kT) = e^(−${x() < 1000 ? x().toFixed(3) : '∞'}) = ${ratio() > 1e-3 ? ratio().toFixed(4) : sci(ratio())}`, small ? w / 2 : lx0 + lw / 2, top - 30, { s: small ? 11 : 13, c: '#86efac', dir: 'ltr' });
        const kT = KB * S.T, cr = c[0] ? c[1] / c[0] : Infinity, lam = HC / S.dE;
        M.kT.textContent = sci(kT, 3); M.x.textContent = x() < 1e4 ? x().toFixed(3) : sci(x()); M.R.textContent = ratio() > 1e-3 ? ratio().toFixed(4) : sci(ratio());
        M.C.textContent = isFinite(cr) ? cr.toFixed(3) : '∞'; M.N1.textContent = String(c[0]); M.N2.textContent = String(c[1]);
        M.L.textContent = (lam >= 1e4 ? (lam / 1000).toFixed(1) + ' µm' : lam.toFixed(0) + ' nm') + ' (' + region(lam) + ')';
        api.cap(caption());
        // graph: N2/N1 vs T
        const Tm = Math.pow(10, Math.ceil(Math.log10(S.T * 1.5) * 2) / 2), Tmax = Math.max(Tm, 50);
        const P = H.plot(G, { x0: 0, x1: Tmax, y0: 0, y1: 1.6, xl: 'T (K)', yl: 'N2/N1', xt: [Tmax / 4, Tmax / 2, 3 * Tmax / 4].map(v => +v.toPrecision(2)) });
        P.g.strokeStyle = '#f87171'; P.g.setLineDash([4, 4]); P.g.beginPath(); P.g.moveTo(P.X(0), P.Y(1)); P.g.lineTo(P.X(Tmax), P.Y(1)); P.g.stroke(); P.g.setLineDash([]);
        H.text(P.g, 'N2 = N1 (لا يُتجاوز بالتسخين)', P.X(Tmax * 0.5), P.Y(1) - 8, { s: 10, c: '#fca5a5' });
        P.g.strokeStyle = '#facc15'; P.g.lineWidth = 2.2; P.g.beginPath();
        for (let i = 0; i <= 200; i++) { const T = Tmax * i / 200, v = T > 0 ? Math.exp(-S.dE / (KB * T)) : 0; i ? P.g.lineTo(P.X(T), P.Y(v)) : P.g.moveTo(P.X(T), P.Y(v)); } P.g.stroke();
        P.g.fillStyle = '#fff'; P.g.beginPath(); P.g.arc(P.X(S.T), P.Y(ratio()), 5, 0, 7); P.g.fill();
        if (isFinite(cr)) { P.g.fillStyle = S.pump ? '#f87171' : '#4ade80'; P.g.beginPath(); P.g.arc(P.X(S.T), P.Y(Math.min(1.58, cr)), 4, 0, 7); P.g.fill(); }
      },
    };
  }

  PHYS.register('atom', {
    title: 'محاكي الأطياف الذرية والليزر', sub: 'أنموذج بور، أنواع الأطياف، الأشعة السينية، تأثير كومبتن، الليزر، توزيع بولتزمان',
    modes: [['bohr', 'أنموذج بور'], ['spectra', 'أنواع الأطياف'], ['xray', 'الأشعة السينية'], ['compton', 'تأثير كومبتن'], ['laser', 'الليزر'], ['boltz', 'توزيع بولتزمان']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      if (mode === 'spectra') return spectra(api, ui, pre);
      if (mode === 'xray') return xray(api, ui, pre);
      if (mode === 'compton') return compton(api, ui, pre);
      if (mode === 'laser') return laser(api, ui, pre);
      if (mode === 'boltz') return boltz(api, ui, pre);
      return bohr(api, ui, pre);
    },
  });
})();
// Nuclear physics (chapter 9). Real models:
//  nucleus : R = r0 A^(1/3), q = Ze, m' = A u, rho = u/(4/3 pi r0^3); stability from the semi-empirical mass formula (SEMF) with
//            atomic-mass Q-values (Qβ−, QEC, Qα) + measured light stable nuclides -> N–Z chart.
//  binding : measured B/A table (AME) + SEMF curve; Δm = Z mH + N mn − M ; Eb = Δm c² (c² = 931 MeV/u); Q from binding energies.
//  decay   : Q-values of real nuclides; α KE = Q(A−4)/A, recoil = 4Q/A; β continuous spectrum; motion in B (r = p/qB) or E field
//            (y = qEx²/2pv); absorbers: α Bragg–Kleeman range, β Katz–Penfold range, γ exp(−μx) with NIST μ/ρ.
//  halflife: every nucleus decays with probability λdt (λ = ln2/T) — Monte-Carlo, compared with N0 e^(−λt).
//  fission : four-factor formula k = η ε p f · P_NL (η from σf, σa of U-235/U-238), neutron Monte-Carlo whose fates are drawn from
//            the same factors (fast/thermal, resonance capture, moderator, control rods, leakage), weighted population.
//  fusion  : D–T Maxwellian plasma, Coulomb barrier U = 1.44 MeV·fm Z1Z2/r, Gamow tunnelling exp(−√(EG/E)), Bosch–Hale <σv>.
(function () {
  const H = PHYS.H;
  const SYM = 'n H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ');
  const ARN = { H: 'الهيدروجين', He: 'الهيليوم', Li: 'الليثيوم', Be: 'البريليوم', B: 'البورون', C: 'الكاربون', N: 'النيتروجين', O: 'الأوكسجين', F: 'الفلور', Ne: 'النيون', Na: 'الصوديوم', Mg: 'المغنيسيوم', Al: 'الألمنيوم', Si: 'السليكون', P: 'الفسفور', S: 'الكبريت', Cl: 'الكلور', Ar: 'الأركون', K: 'البوتاسيوم', Ca: 'الكالسيوم', Ti: 'التيتانيوم', Cr: 'الكروم', Mn: 'المنغنيز', Fe: 'الحديد', Co: 'الكوبلت', Ni: 'النيكل', Cu: 'النحاس', Zn: 'الخارصين', Kr: 'الكربتون', Sr: 'السترونتيوم', Y: 'الإتريوم', Zr: 'الزركونيوم', Mo: 'الموليبدنيوم', Ag: 'الفضة', Sn: 'القصدير', I: 'اليود', Xe: 'الزينون', Cs: 'السيزيوم', Ba: 'الباريوم', Pt: 'البلاتين', Au: 'الذهب', Hg: 'الزئبق', Pb: 'الرصاص', Bi: 'البزموث', Po: 'البولونيوم', Rn: 'الرادون', Ra: 'الراديوم', Th: 'الثوريوم', Pa: 'البروتكتينيوم', U: 'اليورانيوم', Np: 'النبتونيوم', Pu: 'البلوتونيوم' };
  const C2 = 931, MH = 1.007825, MN = 1.008665, UKG = 1.66e-27, QE = 1.6e-19, R0 = 1.2;
  const def = (v, d) => (v === undefined || v === null || v === '' || (typeof v === 'number' && isNaN(v))) ? d : v;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = 'Cairo,system-ui,sans-serif';
  // measured binding energy per nucleon (MeV) — AME
  const BT = [['H', 1, 2, 1.112], ['H', 1, 3, 2.827], ['He', 2, 3, 2.573], ['He', 2, 4, 7.074], ['Li', 3, 6, 5.332], ['Li', 3, 7, 5.606], ['Be', 4, 9, 6.463], ['B', 5, 10, 6.475], ['B', 5, 11, 6.928], ['C', 6, 12, 7.680], ['C', 6, 14, 7.520], ['N', 7, 14, 7.476], ['O', 8, 16, 7.976], ['F', 9, 19, 7.779], ['Ne', 10, 20, 8.032], ['Na', 11, 23, 8.112], ['Mg', 12, 24, 8.261], ['Al', 13, 27, 8.332], ['Si', 14, 28, 8.448], ['P', 15, 31, 8.481], ['S', 16, 32, 8.493], ['Cl', 17, 35, 8.520], ['K', 19, 39, 8.557], ['Ca', 20, 40, 8.551], ['Ti', 22, 48, 8.723], ['Cr', 24, 52, 8.776], ['Mn', 25, 55, 8.765], ['Fe', 26, 56, 8.790], ['Co', 27, 59, 8.768], ['Ni', 28, 62, 8.795], ['Cu', 29, 63, 8.752], ['Cu', 29, 64, 8.739], ['Zn', 30, 66, 8.760], ['Kr', 36, 84, 8.717], ['Kr', 36, 92, 8.513], ['Sr', 38, 88, 8.733], ['Zr', 40, 90, 8.710], ['Mo', 42, 98, 8.635], ['Ag', 47, 107, 8.554], ['Sn', 50, 120, 8.505], ['I', 53, 127, 8.445], ['Xe', 54, 132, 8.428], ['Ba', 56, 138, 8.393], ['Ba', 56, 141, 8.326], ['Nd', 60, 142, 8.346], ['Sm', 62, 152, 8.244], ['Gd', 64, 158, 8.202], ['Er', 68, 166, 8.142], ['Yb', 70, 174, 8.106], ['W', 74, 184, 8.005], ['Pt', 78, 195, 7.927], ['Au', 79, 197, 7.916], ['Hg', 80, 202, 7.897], ['Pb', 82, 208, 7.867], ['Bi', 83, 209, 7.848], ['Ra', 88, 226, 7.662], ['Th', 90, 232, 7.615], ['U', 92, 235, 7.591], ['U', 92, 238, 7.570], ['Pu', 94, 239, 7.560]];
  const BTAB = {}; BT.forEach(b => { BTAB[b[1] + '_' + b[2]] = b[3]; });
  function semf(Z, A) {
    if (A < 2 || Z < 0 || Z > A) return 0;
    const N = A - Z, a3 = Math.cbrt(A);
    let B = 15.75 * A - 17.8 * a3 * a3 - 0.711 * Z * (Z - 1) / a3 - 23.7 * (N - Z) * (N - Z) / A;
    if (Z % 2 === 0 && N % 2 === 0) B += 11.18 / Math.sqrt(A); else if (Z % 2 && N % 2) B -= 11.18 / Math.sqrt(A);
    return B;
  }
  const hasTab = (Z, A) => BTAB[Z + '_' + A] !== undefined;
  const Eb = (Z, A) => A < 2 ? 0 : hasTab(Z, A) ? BTAB[Z + '_' + A] * A : Math.max(0, semf(Z, A));
  function zBest(A) { // β-stable Z: minimum atomic mass  <=> max  B + (mn − mH)c² Z
    let bz = 1, bv = -1e9; for (let Z = 1; Z <= Math.min(A, 110); Z++) { const v = semf(Z, A) + 0.782 * Z; if (v > bv) { bv = v; bz = Z; } }
    for (const b of BT) if (b[2] === A) return b[1];
    return bz;
  }
  const LIGHT = { '1_1': 1, '1_2': 1, '2_3': 1, '2_4': 1, '3_6': 1, '3_7': 1, '4_9': 1, '5_10': 1, '5_11': 1, '6_12': 1, '6_13': 1, '7_14': 1, '7_15': 1, '8_16': 1, '8_17': 1, '8_18': 1, '9_19': 1, '10_20': 1, '10_21': 1, '10_22': 1 };
  // stability class: 's' stable, 'bm' β−, 'bp' β+/EC, 'a' α, 'u' unbound (drips a nucleon at once)
  function stab(Z, A) {
    const N = A - Z;
    if (N < 0) return 'u';
    if (A === 1) return Z === 1 ? 's' : 'bm';
    if (A <= 22) {
      if (LIGHT[Z + '_' + A]) return 's';
      if (A === 5 || A === 8) return 'u';
      if (N > 2 * Z + 3 || Z > N + 2) return 'u';
      const zs = Object.keys(LIGHT).map(k => k.split('_').map(Number)).filter(q => q[1] === A).map(q => q[0]);
      if (!zs.length) return Z * 2 > A ? 'bp' : 'bm';
      return Z < Math.min.apply(null, zs) ? 'bm' : 'bp';
    }
    const B0 = semf(Z, A);
    if (B0 - semf(Z, A - 1) < 0) return 'u';
    if (Z > 1 && B0 - semf(Z - 1, A - 1) < 0) return 'u';
    const Qbm = semf(Z + 1, A) - B0 - 0.782, Qec = semf(Z - 1, A) - B0 + 0.782;
    if (Qbm > 0) return 'bm';
    if (Qec > 0) return 'bp';
    if (Z > 83) return 'a';
    return 's';
  }
  const CLSCOL = { s: '#f8fafc', bm: '#38bdf8', bp: '#f87171', a: '#facc15' };
  const CLSNAME = { s: 'مستقرة', bm: 'β⁻ (بيتا السالبة)', bp: 'β⁺ أو أسر إلكتروني', a: 'α (الفا)', u: 'غير مرتبطة' };
  let CLSGRID = null; // [Z][N]
  function clsGrid() {
    if (CLSGRID) return CLSGRID; CLSGRID = [];
    for (let Z = 0; Z <= 100; Z++) { const row = []; for (let N = 0; N <= 160; N++) row.push(Z === 0 ? 'u' : stab(Z, Z + N)); CLSGRID.push(row); }
    return CLSGRID;
  }
  const nzStableCache = {};
  function nzStable(Z) { // N/Z of the β-stable nuclei for this Z
    if (nzStableCache[Z]) return nzStableCache[Z];
    const g = clsGrid()[Z] || []; const ns = []; g.forEach((c, N) => { if (c === 's' || (Z > 83 && c === 'a')) ns.push(N); });
    let r; if (ns.length) r = (ns.reduce((a, b) => a + b, 0) / ns.length) / Z; else { let A = 2 * Z; while (A < 3 * Z + 20 && zBest(A) < Z) A++; r = (A - Z) / Z; }
    nzStableCache[Z] = r; return r;
  }
  const elName = Z => ARN[SYM[Z]] || ('العنصر ' + SYM[Z]);
  const hn = (Z, A, s, star) => `<span dir="ltr" style="white-space:nowrap"><sup>${A}</sup><sub>${Z}</sub>${s || SYM[Z]}${star ? '*' : ''}</span>`;
  const sci = (x, d) => { if (x === 0) return '0'; if (!isFinite(x)) return '—'; const e = Math.floor(Math.log10(Math.abs(x))); const m = x / Math.pow(10, e); return m.toFixed(def(d, 2)) + '×10' + sup(e); };
  const SUPS = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const fmtN = x => x >= 0.01 && x < 1e4 ? x.toFixed(x < 1 ? 3 : 2) : sci(x, 2);
  const sup = n => String(n).split('').map(c => SUPS[c] || c).join('');

  // ---- drawing helpers
  function tw(g, s, size, w) { g.save(); g.font = `${w || 700} ${size}px ${FONT}`; const r = g.measureText(s).width; g.restore(); return r; }
  // nuclide symbol ^A_Z X ; item = {Z, A, s (symbol), c, star}
  function nucW(it, s) { const sym = (it.s || SYM[it.Z]) + (it.star ? '*' : ''); const k = Math.max(11, s * 0.55); return Math.max(tw(g0(), String(it.A), k), tw(g0(), String(it.Z), k)) + 2 + tw(g0(), sym, s, 800); }
  let _g0 = null; const g0 = () => _g0 || (_g0 = document.createElement('canvas').getContext('2d'));
  function nucDraw(g, x, y, it, s) { // x = left edge
    const sym = (it.s || SYM[it.Z]) + (it.star ? '*' : ''), k = Math.max(11, s * 0.55), c = it.c || '#e8ecff';
    const wn = Math.max(tw(g, String(it.A), k), tw(g, String(it.Z), k));
    H.text(g, String(it.A), x + wn, y - s * 0.33, { s: k, a: 'right', c: it.cA || c, dir: 'ltr' });
    H.text(g, String(it.Z), x + wn, y + s * 0.38, { s: k, a: 'right', c: it.cZ || c, dir: 'ltr' });
    H.text(g, sym, x + wn + 2, y, { s, a: 'left', c, dir: 'ltr', w: 800 });
  }
  // equation: array of items (objects = nuclides, strings = operators/text) drawn centered at cx
  function eqDraw(g, cx, y, items, s) {
    const ws = items.map(it => typeof it === 'string' ? tw(g, it, s * 0.9) + 10 : nucW(it, s) + 6);
    let total = ws.reduce((a, b) => a + b, 0); let sc = 1; const maxW = g.canvas.clientWidth ? Infinity : Infinity; void maxW;
    let x = cx - total * sc / 2;
    items.forEach((it, i) => { if (typeof it === 'string') H.text(g, it, x + ws[i] / 2, y, { s: s * 0.9, c: '#cbd5ff', dir: 'ltr' }); else nucDraw(g, x + 3, y, it, s); x += ws[i]; });
    return total;
  }
  function eqWidth(g, items, s) { return items.map(it => typeof it === 'string' ? tw(g, it, s * 0.9) + 10 : nucW(it, s) + 6).reduce((a, b) => a + b, 0); }
  function eqFit(g, cx, y, items, s, maxW) { let ss = s; while (ss > 13 && eqWidth(g, items, ss) > maxW) ss -= 1; return eqDraw(g, cx, y, items, ss); }

  // packed nucleus (sunflower), protons red, neutrons green
  const nucCache = {};
  function nucPts(Z, A) {
    const key = Z + '_' + A; if (nucCache[key]) return nucCache[key];
    const pts = []; for (let i = 0; i < A; i++) { const r = Math.sqrt((i + 0.5) / A), a = i * 2.39996; pts.push({ x: r * Math.cos(a), y: r * Math.sin(a), r, p: false }); }
    let s = (A * 7919 + Z * 104729) % 2147483647 || 1; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const idx = pts.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    for (let k = 0; k < Z && k < A; k++) pts[idx[k]].p = true;
    pts.sort((a, b) => b.r - a.r); nucCache[key] = pts; return pts;
  }
  function drawNucleus(g, cx, cy, Z, A, R, o) {
    o = o || {}; const pts = nucPts(Z, A), rb = A === 1 ? R : R / Math.sqrt(A) * 1.12, t = o.t || 0, jit = o.jit || 0;
    if (o.glow) { g.save(); g.beginPath(); g.arc(cx, cy, R * 1.25, 0, 7); g.fillStyle = o.glow; g.shadowColor = o.glow; g.shadowBlur = 30; g.globalAlpha = 0.35; g.fill(); g.restore(); }
    pts.forEach((p, i) => {
      const x = cx + p.x * (R - rb * 0.6) + (jit ? Math.sin(t * 23 + i * 1.7) * jit : 0), y = cy + p.y * (R - rb * 0.6) + (jit ? Math.cos(t * 19 + i * 2.3) * jit : 0);
      const gr = g.createRadialGradient(x - rb * 0.35, y - rb * 0.35, rb * 0.1, x, y, rb);
      if (p.p) { gr.addColorStop(0, '#fecaca'); gr.addColorStop(0.5, '#ef4444'); gr.addColorStop(1, '#7f1d1d'); } else { gr.addColorStop(0, '#bbf7d0'); gr.addColorStop(0.5, '#22c55e'); gr.addColorStop(1, '#14532d'); }
      g.beginPath(); g.arc(x, y, rb, 0, 7); g.fillStyle = gr; g.fill();
    });
  }
  function ball(g, x, y, r, kind) {
    const c = { p: ['#fecaca', '#ef4444', '#7f1d1d'], n: ['#bbf7d0', '#22c55e', '#14532d'] }[kind];
    const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); gr.addColorStop(0, c[0]); gr.addColorStop(0.5, c[1]); gr.addColorStop(1, c[2]);
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill();
  }
  function line(g, pts, col, w, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
  function panelBox(g, x, y, w, h, title) { g.save(); H.rr(g, x, y, w, h, 12); g.fillStyle = 'rgba(8,12,32,.55)'; g.fill(); g.strokeStyle = '#2c3870'; g.lineWidth = 1; g.stroke(); g.restore(); if (title) H.text(g, title, x + w - 10, y + 14, { s: 12, a: 'right', c: '#9fb0e8' }); }
  const cairo = arr => arr.forEach(b => { b.style.fontFamily = FONT; b.style.fontSize = '17px'; });
  // on narrow screens keep the caption short (first sentences only) so it does not hide the apparatus
  function capFit(api, html, w) {
    if (w >= 640) return api.cap(html);
    const parts = html.split(/(?<=[.؛!:])\s+/); let out = '', n = 0;
    for (const p of parts) { const l = p.replace(/<[^>]+>/g, '').length; if (out && n + l > 135) break; out += (out ? ' ' : '') + p; n += l; }
    api.cap(out);
  }
  const botPad = w => w < 640 ? 112 : 84;

  PHYS.register('nuc', {
    title: 'محاكي الفيزياء النووية', sub: 'النواة، طاقة الربط، الانحلال، عمر النصف، الانشطار والمفاعل، الاندماج',
    modes: [['nucleus', 'تركيب النواة'], ['binding', 'طاقة الربط'], ['decay', 'الانحلال الإشعاعي'], ['halflife', 'عمر النصف'], ['fission', 'الانشطار والمفاعل'], ['fusion', 'الاندماج النووي']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      if (mode === 'binding') return mBinding(api, ui, pre);
      if (mode === 'decay') return mDecay(api, ui, pre);
      if (mode === 'halflife') return mHalf(api, ui, pre);
      if (mode === 'fission') return mFission(api, ui, pre);
      if (mode === 'fusion') return mFusion(api, ui, pre);
      return mNucleus(api, ui, pre);
    },
  });

  // =====================================================================  NUCLEUS
  function mNucleus(api, ui, pre) {
    const S = { Z: clamp(Math.round(+def(pre.Z, 13)), 1, 100), A: 0, t: 0 };
    S.A = clamp(Math.round(+def(pre.A, S.Z === 13 ? 27 : S.Z + Math.round(S.Z * nzStable(S.Z)))), S.Z, 260);
    const EX = [['', '— اختر نواة —'], ['1_2', 'الديوترون ²H'], ['2_4', 'الهيليوم ⁴He (جسيمة الفا)'], ['3_6', 'الليثيوم ⁶Li'], ['3_7', 'الليثيوم ⁷Li'], ['3_8', 'الليثيوم ⁸Li'], ['6_12', 'الكاربون ¹²C'], ['6_14', 'الكاربون ¹⁴C'], ['13_27', 'الألمنيوم ²⁷Al'], ['26_56', 'الحديد ⁵⁶Fe'], ['27_60', 'الكوبلت ⁶⁰Co'], ['29_64', 'النحاس ⁶⁴Cu'], ['79_198', 'الذهب ¹⁹⁸Au'], ['82_208', 'الرصاص ²⁰⁸Pb'], ['88_226', 'الراديوم ²²⁶Ra'], ['92_235', 'اليورانيوم ²³⁵U'], ['92_238', 'اليورانيوم ²³⁸U']];
    let sZ = null, sA = null;
    ui.select('أمثلة', EX, '', k => { if (!k || !sZ) return; const q = k.split('_').map(Number); sZ.set(q[0]); sA.set(q[1]); });
    sZ = ui.slider('العدد الذري Z (عدد البروتونات)', 1, 100, 1, S.Z, v => String(v), v => { S.Z = v; if (sA && S.A < v) sA.set(v); });
    sA = ui.slider('العدد الكتلي A (عدد النيوكليونات)', 1, 260, 1, S.A, v => String(v), v => { if (v < S.Z) { v = S.Z; if (sA) setTimeout(() => sA.set(S.Z)); } S.A = v; });
    const r = ui.row();
    ui.button(r, '＋ نيوترون (نظير أثقل)', '', () => sA.set(Math.min(260, S.A + 1)));
    ui.button(r, '－ نيوترون (نظير أخف)', '', () => sA.set(Math.max(S.Z, S.A - 1)));
    const M = ui.meters([['N', 'عدد النيوترونات N = A − Z'], ['NZ', 'النسبة N/Z'], ['R', 'نصف القطر R (F)'], ['Rm', 'R (m)'], ['q', 'شحنة النواة q = Ze (C)'], ['m', 'الكتلة التقريبية m′ = A u (kg)'], ['V', 'الحجم V (m³)'], ['rho', 'الكثافة ρ (kg/m³)'], ['Eb', 'معدل طاقة الربط E′b (MeV)'], ['st', 'حالة النواة']]);
    cairo([M.Rm, M.q, M.m, M.V, M.rho]);
    const G = ui.graph();
    ui.note('<b>R = r₀ ∛A</b> و r₀ = 1.2×10⁻¹⁵ m: نصف القطر يتغير <b>طردياً مع ∛A</b> (س1 وزاري). ولأن V ∝ A و m′ ∝ A تبقى <b>الكثافة ثابتة</b> ≈ 2.3×10¹⁷ kg/m³ لكل النوى.<br>مثال وزاري: نواة ⁶⁴Cu: R = 1.2 × ∛64 = <b>4.8 F</b> ، q = 29 × 1.6×10⁻¹⁹ = <b>46.4×10⁻¹⁹ C</b>.');
    let off = null, offKey = '';
    function chartImg(cw, ch, d) {
      const key = cw + 'x' + ch + 'x' + d; if (off && offKey === key) return off;
      off = document.createElement('canvas'); off.width = Math.round(cw * d); off.height = Math.round(ch * d); offKey = key;
      const o = off.getContext('2d'); o.setTransform(d, 0, 0, d, 0, 0); const grid = clsGrid();
      const cx = cw / 101, cy = ch / 161;
      for (let Z = 1; Z <= 100; Z++) for (let N = 0; N <= 160; N++) { const c = grid[Z][N]; if (c === 'u') continue; o.fillStyle = CLSCOL[c]; o.globalAlpha = c === 's' ? 1 : 0.55; o.fillRect(Z * cx, ch - (N + 1) * cy, Math.max(1, cx), Math.max(1, cy)); }
      return off;
    }
    return {
      step(dt) { S.t += dt; },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const Z = S.Z, A = S.A, N = A - Z, cls = stab(Z, A), bot = botPad(w), wide = w >= 640;
        // regions
        let nb, cb; // nucleus box / chart box
        if (wide) { nb = [10, 10, w * 0.46, h - bot - 16]; cb = [w * 0.49, 52, w * 0.51 - 14, h - bot - 62]; }
        else { nb = [8, 46, w - 16, (h - bot - 46) * 0.52]; cb = [8, nb[1] + nb[3] + 8, w - 16, (h - bot) - nb[1] - nb[3] - 12]; }
        panelBox(g, nb[0], nb[1], nb[2], nb[3]);
        // notation
        const ncx = nb[0] + nb[2] / 2;
        const lab = { Z, A, c: '#fff', cA: '#fde68a', cZ: '#fca5a5' }; const sz = wide ? 34 : 26;
        const lw = nucW(lab, sz); nucDraw(g, nb[0] + 16, nb[1] + 30, lab, sz);
        H.text(g, 'نواة ' + elName(Z), nb[0] + nb[2] - 12, nb[1] + 24, { s: wide ? 16 : 13, a: 'right', c: '#e8ecff' });
        H.text(g, `Z = ${Z}   N = ${N}   A = ${A}`, nb[0] + 16 + lw + 10, nb[1] + 32, { s: 12, a: 'left', c: '#9fb0e8', dir: 'ltr' });
        // nucleus drawing to scale
        const top = nb[1] + 52, availH = nb[3] - 52 - 30, Rmax = Math.max(16, Math.min(nb[2] * 0.42, availH * 0.5 - 16));
        const kpx = Rmax / (R0 * Math.cbrt(260)), Rf = R0 * Math.cbrt(A), Rpx = kpx * Rf, ccx = ncx, ccy = top + availH / 2 - 10;
        g.save(); g.setLineDash([4, 4]); g.strokeStyle = 'rgba(148,163,184,.35)'; g.beginPath(); g.arc(ccx, ccy, kpx * R0 * Math.cbrt(238), 0, 7); g.stroke(); g.restore();
        H.text(g, '²³⁸U للمقارنة', ccx + kpx * R0 * Math.cbrt(238) * 0.72, ccy - kpx * R0 * Math.cbrt(238) * 0.78, { s: 11, c: '#7f8bbd' });
        drawNucleus(g, ccx, ccy, Z, A, Rpx, { t: S.t, jit: Math.min(1.2, Rpx / 60) });
        // radius arrow
        H.arrow(g, ccx, ccy + Rpx + 12, ccx + Rpx, ccy + Rpx + 12, '#fde68a', 1.5, 6);
        H.text(g, `R = 1.2 ∛${A} = ${Rf.toFixed(2)} F`, ccx, ccy + Rpx + 26, { s: 12, c: '#fde68a', dir: 'ltr' });
        // legend
        const ly = nb[1] + nb[3] - 14; ball(g, nb[0] + nb[2] - 20, ly, 6, 'p'); H.text(g, 'بروتون (+e)', nb[0] + nb[2] - 32, ly, { s: 11, a: 'right' });
        ball(g, nb[0] + nb[2] - 120, ly, 6, 'n'); H.text(g, 'نيوترون (متعادل)', nb[0] + nb[2] - 132, ly, { s: 11, a: 'right' });
        // ---- N-Z chart
        panelBox(g, cb[0], cb[1], cb[2], cb[3]);
        const px = cb[0] + 34, py = cb[1] + 34, pw = cb[2] - 46, ph = cb[3] - 74;
        const d = api.canvas.width / w; g.drawImage(chartImg(pw, ph, d), px, py, pw, ph);
        const X = z => px + (z + 0.5) * pw / 101, Y = n => py + ph - (n + 0.5) * ph / 161;
        g.strokeStyle = '#8b97c9'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + ph); g.lineTo(px + pw, py + ph); g.stroke();
        line(g, [[X(0), Y(0)], [X(100), Y(100)]], 'rgba(253,230,138,.7)', 1.5, [5, 4]); H.text(g, 'N = Z', X(78), Y(86), { s: 11, c: '#fde68a', dir: 'ltr' });
        [0, 20, 40, 60, 80, 100].forEach(v => H.text(g, String(v), X(v), py + ph + 10, { s: 10, c: '#7f8bbd', dir: 'ltr' }));
        [0, 40, 80, 120, 160].forEach(v => H.text(g, String(v), px - 6, Y(v), { s: 10, a: 'right', c: '#7f8bbd', dir: 'ltr' }));
        H.text(g, 'Z →', px + pw + 8, py + ph + 10, { s: 11, a: 'right', c: '#aab6e8', dir: 'ltr' }); H.text(g, 'N ↑', px - 30, py - 8, { s: 11, a: 'left', c: '#aab6e8', dir: 'ltr' });
        H.text(g, 'مخطط الاستقرار (N مقابل Z)', px + pw - 2, cb[1] + 14, { s: 12, a: 'right', c: '#cbd5ff' });
        // current point
        const cxp = X(Z), cyp = Y(Math.min(160, N));
        line(g, [[cxp, py + ph], [cxp, cyp]], 'rgba(255,255,255,.35)', 1, [3, 3]); line(g, [[px, cyp], [cxp, cyp]], 'rgba(255,255,255,.35)', 1, [3, 3]);
        g.beginPath(); g.arc(cxp, cyp, 6 + Math.sin(S.t * 5) * 1.5, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.stroke();
        // decay arrow on chart
        if (cls === 'bm') H.arrow(g, cxp, cyp, X(Z + 6), Y(N - 6), '#38bdf8', 2, 7);
        if (cls === 'bp') H.arrow(g, cxp, cyp, X(Z - 6), Y(N + 6), '#f87171', 2, 7);
        if (cls === 'a') H.arrow(g, cxp, cyp, X(Z - 8), Y(N - 8), '#facc15', 2, 7);
        // legend
        const lg = [['s', 'مستقرة'], ['bm', 'β⁻'], ['bp', 'β⁺/أسر'], ['a', 'α']]; let lx = cb[0] + cb[2] - 12; const lyy = cb[1] + cb[3] - 12;
        lg.forEach(([k, t]) => { g.fillStyle = CLSCOL[k]; g.fillRect(lx - 10, lyy - 5, 10, 10); H.text(g, t, lx - 14, lyy, { s: 11, a: 'right' }); lx -= tw(g, t, 11) + 30; });
        // meters
        const Rm = Rf * 1e-15, V = 4 / 3 * Math.PI * Rm * Rm * Rm, m = A * UKG, eb = Eb(Z, A);
        M.N.textContent = String(N); M.NZ.textContent = (N / Z).toFixed(3); M.R.textContent = Rf.toFixed(3); M.Rm.textContent = sci(Rm, 2);
        M.q.textContent = sci(Z * QE, 2); M.m.textContent = sci(m, 3); M.V.textContent = sci(V, 2); M.rho.textContent = sci(m / V, 2);
        M.Eb.textContent = A < 2 || cls === 'u' ? '—' : (eb / A).toFixed(3) + (hasTab(Z, A) ? '' : ' ≈');
        M.st.textContent = CLSNAME[cls]; M.st.style.color = cls === 'u' ? '#94a3b8' : (CLSCOL[cls] === '#f8fafc' ? '#4ade80' : CLSCOL[cls]); M.st.style.fontSize = '15px';
        // caption
        const ns = nzStable(Z), nz = (N / Z).toFixed(2), X0 = hn(Z, A);
        let c;
        if (cls === 's') c = `النواة ${X0} <b>مستقرة</b>: نسبة N/Z = ${nz} تقع داخل حزام الاستقرار، فالقوة النووية القوية (قصيرة المدى ولا تعتمد على الشحنة) تتغلب على تنافر ${Z > 1 ? Z + ' بروتونات' : 'البروتونات'}. لاحظ أن النوى الثقيلة تحتاج نيوترونات أكثر (N/Z > 1).`;
        else if (cls === 'bm') c = `${X0}: N/Z = ${nz} <b>أكبر</b> من النسبة اللازمة للاستقرار (≈ ${ns.toFixed(2)}) ← تنحل ب<b>بيتا السالبة</b>: نيوترون يتحول إلى بروتون <span dir="ltr">n → p + β⁻ + ν̄</span> فيزداد Z بواحد ويبقى A ثابتاً.`;
        else if (cls === 'bp') c = `${X0}: N/Z = ${nz} <b>أصغر</b> من النسبة اللازمة للاستقرار (≈ ${ns.toFixed(2)}) ← تنحل ب<b>بيتا الموجبة أو الأسر الإلكتروني</b>: <span dir="ltr">p → n + β⁺ + ν</span> فيقل Z بواحد ويبقى A ثابتاً.`;
        else if (cls === 'a') c = `${X0} نواة <b>ثقيلة</b> كتلتها وحجمها كبيران: تنحل ب<b>انحلال الفا</b> فتتخلص من ⁴₂He ويقل A بأربعة وZ باثنين لتصبح أكثر استقراراً.`;
        else c = `${X0}: عدد النيوترونات بعيد جداً عن حزام الاستقرار، فالنواة <b>غير مرتبطة</b> وتطرد نيوكليوناً فوراً (أو لا تتكون أصلاً).`;
        capFit(api, c, w);
        // graph: R vs A
        const P = H.plot(G, { x0: 0, x1: 260, y0: 0, y1: 8, xl: 'A', yl: 'R (F)', xt: [50, 100, 150, 200, 250] });
        P.g.strokeStyle = '#7fb2ff'; P.g.lineWidth = 2.5; P.g.beginPath(); for (let a = 1; a <= 260; a += 2) { const y = P.Y(R0 * Math.cbrt(a)); a === 1 ? P.g.moveTo(P.X(a), y) : P.g.lineTo(P.X(a), y); } P.g.stroke();
        P.g.fillStyle = '#fde68a'; P.g.beginPath(); P.g.arc(P.X(A), P.Y(Rf), 5, 0, 7); P.g.fill();
        H.text(P.g, 'R = 1.2 ∛A', P.X(200), P.Y(4.2), { s: 11, c: '#7fb2ff', dir: 'ltr' });
      },
    };
  }

  // =====================================================================  BINDING
  function mBinding(api, ui, pre) {
    const S = { A: clamp(Math.round(+def(pre.A, 56)), 2, 240), react: def(pre.react, 'none'), t: 0 };
    ui.slider('العدد الكتلي A', 2, 240, 1, S.A, v => String(v), v => { S.A = v; });
    ui.select('عرض تفاعل على المنحني', [['none', 'لا شيء'], ['fission', 'انشطار ²³⁵U ← ¹⁴¹Ba + ⁹²Kr'], ['fusion', 'اندماج ²H + ³H ← ⁴He']], S.react, k => { S.react = k; });
    const M = ui.meters([['Z', 'Z (الأكثر استقراراً)'], ['N', 'N'], ['sum', 'Z mH + N mn (u)', 1], ['Mat', 'كتلة الذرة M (u)', 1], ['dm', 'النقص الكتلي Δm (u)'], ['Eb', 'طاقة الربط Eb (MeV)'], ['Ebn', 'E′b = Eb/A (MeV/نيوكليون)', 1], ['Q', 'طاقة التفاعل Q (MeV)', 1]]);
    const G = ui.graph();
    ui.note('<b>Δm = Z mH + N mn − M</b> ، <b>Eb = Δm c²</b> (c² = 931 MeV/u)، <b>E′b = Eb/A</b>.<br>النوى المتوسطة (مثل ⁵⁶Fe) لها أكبر E′b فهي <b>الأكثر استقراراً</b>؛ لذا النوى الثقيلة <b>تنشطر</b> والخفيفة <b>تندمج</b> لتنتقل نحو القمة، وفي الحالتين تتحرر طاقة.<br>مثال: الديوترون Δm = 0.002388 u ⇒ Eb = 2.223 MeV.');
    const pick = A => { const t = BT.filter(b => b[2] === A); return t.length ? t[0][1] : zBest(A); };
    const curve = []; for (let A = 16; A <= 250; A += 2) { const Z = zBest(A); curve.push([A, semf(Z, A) / A]); }
    return {
      step(dt) { S.t += dt; },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const bot = botPad(w), wide = w >= 640, A = S.A, Z = pick(A), N = A - Z, eb = Eb(Z, A), dm = eb / C2, sum = Z * MH + N * MN, Mat = sum - dm;
        let pb, bb;
        if (wide) { pb = [10, 52, w * 0.6, h - bot - 62]; bb = [w * 0.6 + 20, 52, w * 0.4 - 30, h - bot - 62]; }
        else { pb = [8, 46, w - 16, (h - bot - 46) * 0.6]; bb = [8, pb[1] + pb[3] + 8, w - 16, (h - bot) - pb[1] - pb[3] - 16]; }
        if (wide) H.text(g, 'منحني معدل طاقة الربط لكل نيوكليون E′b مقابل العدد الكتلي A', w * 0.36, 22, { s: 15, c: '#e8ecff' });
        panelBox(g, pb[0], pb[1], pb[2], pb[3]);
        const px = pb[0] + 40, py = pb[1] + 18, pw = pb[2] - 54, ph = pb[3] - 46;
        const X = a => px + a / 250 * pw, Y = e => py + ph - e / 9.5 * ph;
        g.strokeStyle = '#2a355f'; g.lineWidth = 1; for (let e = 0; e <= 9; e += 1) { g.beginPath(); g.moveTo(px, Y(e)); g.lineTo(px + pw, Y(e)); g.stroke(); }
        g.strokeStyle = '#8b97c9'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + ph); g.lineTo(px + pw, py + ph); g.stroke();
        [0, 2, 4, 6, 8].forEach(e => H.text(g, String(e), px - 6, Y(e), { s: 10, a: 'right', c: '#7f8bbd', dir: 'ltr' }));
        [50, 100, 150, 200, 250].forEach(a => H.text(g, String(a), X(a), py + ph + 10, { s: 10, c: '#7f8bbd', dir: 'ltr' }));
        H.text(g, 'A', px + pw, py + ph + 24, { s: 12, a: 'right', c: '#aab6e8', dir: 'ltr' }); H.text(g, 'E′b (MeV)', px + 2, py - 8, { s: 11, a: 'left', c: '#aab6e8', dir: 'ltr' });
        // fusion / fission regions
        g.fillStyle = 'rgba(56,189,248,.07)'; g.fillRect(px, py, X(56) - px, ph); g.fillStyle = 'rgba(248,113,113,.07)'; g.fillRect(X(56), py, px + pw - X(56), ph);
        H.arrow(g, X(8), Y(4.2), X(44), Y(4.2), '#38bdf8', 2.5, 9); H.text(g, 'اندماج', X(26), Y(3.6), { s: 13, c: '#38bdf8' });
        H.arrow(g, X(235), Y(4.2), X(110), Y(4.2), '#f87171', 2.5, 9); H.text(g, 'انشطار', X(172), Y(3.6), { s: 13, c: '#f87171' });
        line(g, curve.map(([a, e]) => [X(a), Y(e)]), 'rgba(127,178,255,.6)', 2);
        BT.forEach(b => { g.beginPath(); g.arc(X(b[2]), Y(b[3]), 3, 0, 7); g.fillStyle = '#e2e8f0'; g.fill(); });
        [['H', 2, 1], ['He', 4, 2], ['C', 12, 6], ['U', 238, 92], ['Pb', 208, 82]].forEach(([s, a, z]) => { const e = BTAB[z + '_' + a]; H.text(g, sup(a) + s, X(a) + (a < 10 ? 14 : 0), Y(e) - 12, { s: 11, c: '#fde68a', dir: 'ltr' }); });
        H.text(g, '⁵⁶Fe في القمة: الأكثر استقراراً', X(56) + 10, Y(9.3), { s: 11, a: 'left', c: '#fde68a', dir: 'rtl' });
        // reaction overlay
        let Q = null;
        if (S.react === 'fission') {
          const pU = [X(235), Y(7.591)], pB = [X(141), Y(8.326)], pK = [X(92), Y(8.513)], f = 0.5 + 0.5 * Math.sin(S.t * 3);
          H.arrow(g, pU[0], pU[1], pB[0], pB[1], `rgba(250,204,21,${0.5 + f * 0.5})`, 2.5, 9); H.arrow(g, pU[0], pU[1], pK[0], pK[1], `rgba(250,204,21,${0.5 + f * 0.5})`, 2.5, 9);
          [pU, pB, pK].forEach(p => { g.beginPath(); g.arc(p[0], p[1], 6, 0, 7); g.strokeStyle = '#facc15'; g.lineWidth = 2; g.stroke(); });
          H.text(g, '²³⁵U', pU[0], pU[1] + 16, { s: 11, c: '#facc15', dir: 'ltr' }); H.text(g, '¹⁴¹Ba', pB[0], pB[1] - 14, { s: 11, c: '#facc15', dir: 'ltr' }); H.text(g, '⁹²Kr', pK[0], pK[1] - 14, { s: 11, c: '#facc15', dir: 'ltr' });
          Q = 141 * 8.326 + 92 * 8.513 - 235 * 7.591;
        } else if (S.react === 'fusion') {
          const p2 = [X(2), Y(1.112)], p3 = [X(3), Y(2.827)], p4 = [X(4), Y(7.074)];
          H.arrow(g, p2[0], p2[1], p4[0] + 2, p4[1] + 6, '#facc15', 2.5, 9); H.arrow(g, p3[0], p3[1], p4[0] + 2, p4[1] + 6, '#facc15', 2.5, 9);
          [p2, p3, p4].forEach(p => { g.beginPath(); g.arc(p[0], p[1], 6, 0, 7); g.strokeStyle = '#facc15'; g.lineWidth = 2; g.stroke(); });
          H.text(g, '²H + ³H → ⁴He + n', p4[0] + 16, p4[1] + 30, { s: 12, a: 'left', c: '#facc15', dir: 'ltr' });
          Q = 4 * 7.074 - 2 * 1.112 - 3 * 2.827;
        }
        // current marker
        const ebA = eb / A; line(g, [[X(A), py], [X(A), py + ph]], 'rgba(255,255,255,.4)', 1, [4, 4]);
        g.beginPath(); g.arc(X(A), Y(ebA), 7, 0, 7); g.fillStyle = '#4ade80'; g.shadowColor = '#4ade80'; g.shadowBlur = 12; g.fill(); g.shadowBlur = 0;
        H.text(g, `${sup(A)}${SYM[Z]}: ${ebA.toFixed(2)}`, clamp(X(A), px + 40, px + pw - 40), Y(ebA) + 18, { s: 12, c: '#4ade80', dir: 'ltr' });
        // ---- balance: separated nucleons vs nucleus
        panelBox(g, bb[0], bb[1], bb[2], bb[3], 'النقص الكتلي: المكونات المنفصلة أثقل من النواة');
        const bcx = bb[0] + bb[2] / 2, bcy = bb[1] + 44 + Math.min(40, bb[3] * 0.12), arm = Math.min(bb[2] * 0.36, 150);
        const tilt = clamp(dm / Mat * 22, 0.03, 0.22);
        g.fillStyle = '#64748b'; g.beginPath(); g.moveTo(bcx, bcy); g.lineTo(bcx - 14, bcy + Math.min(150, bb[3] * 0.62)); g.lineTo(bcx + 14, bcy + Math.min(150, bb[3] * 0.62)); g.fill();
        const L = [bcx - arm * Math.cos(tilt), bcy + arm * Math.sin(tilt)], Rr = [bcx + arm * Math.cos(tilt), bcy - arm * Math.sin(tilt)];
        // in RTL view: left pan = separated nucleons (heavier, lower)
        line(g, [L, Rr], '#cbd5e1', 4); g.beginPath(); g.arc(bcx, bcy, 5, 0, 7); g.fillStyle = '#facc15'; g.fill();
        const pan = (p, hh) => { line(g, [p, [p[0] - 34, p[1] + hh]], '#94a3b8', 1); line(g, [p, [p[0] + 34, p[1] + hh]], '#94a3b8', 1); line(g, [[p[0] - 40, p[1] + hh], [p[0] + 40, p[1] + hh]], '#cbd5e1', 3); return [p[0], p[1] + hh]; };
        const hh = Math.min(70, bb[3] * 0.3), pl = pan(L, hh), pr = pan(Rr, hh);
        // separated balls (up to 36 shown)
        const nshow = Math.min(A, 36), rbs = 4.2; let k = 0;
        for (let i = 0; i < nshow; i++) { const isP = i < Math.round(Z * nshow / A); const col = i % 8, row = Math.floor(i / 8); ball(g, pl[0] - 31 + col * 9, pl[1] - 5 - row * 9, rbs, isP ? 'p' : 'n'); k++; }
        if (A > 36) H.text(g, `(${Z}p + ${N}n)`, pl[0], pl[1] + 14, { s: 11, c: '#cbd5ff', dir: 'ltr' });
        else H.text(g, `${Z}p + ${N}n`, pl[0], pl[1] + 14, { s: 11, c: '#cbd5ff', dir: 'ltr' });
        const rn = Math.min(26, 6 + 2.4 * Math.cbrt(A) * 1.5); drawNucleus(g, pr[0], pr[1] - rn - 2, Z, A, rn, {});
        H.text(g, sup(A) + SYM[Z], pr[0], pr[1] + 14, { s: 12, c: '#cbd5ff', dir: 'ltr' });
        const ty = Math.min(bb[1] + bb[3] - 60, pl[1] + 44);
        H.text(g, `Z mH + N mn = ${sum.toFixed(6)} u`, bcx, ty, { s: 12, c: '#e8ecff', dir: 'ltr' });
        H.text(g, `M(${sup(A)}${SYM[Z]}) = ${Mat.toFixed(6)} u`, bcx, ty + 18, { s: 12, c: '#e8ecff', dir: 'ltr' });
        H.text(g, `Δm = ${dm.toFixed(6)} u  ⇒  Eb = Δm × 931 = ${eb.toFixed(2)} MeV`, bcx, ty + 38, { s: 12, c: '#fde68a', dir: 'ltr' });
        // meters
        M.Z.textContent = Z + ' (' + SYM[Z] + ')'; M.N.textContent = String(N); M.sum.textContent = sum.toFixed(6); M.Mat.textContent = Mat.toFixed(6) + (hasTab(Z, A) ? '' : ' ≈');
        M.dm.textContent = dm.toFixed(5); M.Eb.textContent = eb.toFixed(2); M.Ebn.textContent = ebA.toFixed(3); M.Q.textContent = Q === null ? '—' : '+' + Q.toFixed(1);
        let c;
        if (S.react === 'fission') c = `<b>الانشطار</b>: نواة ²³⁵U (E′b ≈ 7.6 MeV) تنقسم إلى نواتين متوسطتين E′b لهما أكبر (≈ 8.4 MeV)، فالنيوكليونات أصبحت أشد ارتباطاً والفرق يتحرر: Q = ΣEb(النواتج) − Eb(U) ≈ <b>${Q.toFixed(0)} MeV</b> مباشرة (≈ 200 MeV مع انحلال النواتج المشعة).`;
        else if (S.react === 'fusion') c = `<b>الاندماج</b>: ²H و ³H نوى خفيفة E′b لها صغير؛ تندمج إلى ⁴He (E′b = 7.07 MeV) فيزداد مجموع طاقة الربط ويتحرر الفرق Q = 28.30 − 2.22 − 8.48 = <b>${Q.toFixed(1)} MeV</b>. لكل نيوكليون: 17.6/5 ≈ 3.5 MeV مقابل 200/236 ≈ 0.85 MeV في الانشطار.`;
        else if (A < 20) c = `${hn(Z, A)} نواة <b>خفيفة</b>: E′b = ${ebA.toFixed(2)} MeV صغير نسبياً، فهي تصبح أكثر استقراراً إذا <b>اندمجت</b> لتكوين نواة أثقل.`;
        else if (A > 120) c = `${hn(Z, A)} نواة <b>ثقيلة</b>: E′b = ${ebA.toFixed(2)} MeV أقل من القمة لأن تنافر كولوم بين ${Z} بروتوناً كبير، فهي تصبح أكثر استقراراً إذا <b>انشطرت</b> إلى نواتين متوسطتين.`;
        else c = `${hn(Z, A)} نواة <b>متوسطة</b> قريبة من القمة (⁵⁶Fe): E′b = ${ebA.toFixed(2)} MeV كبير، لذلك هي من <b>أكثر النوى استقراراً</b>. لتفكيكها نحتاج ${eb.toFixed(0)} MeV.`;
        capFit(api, c, w);
        const P = H.plot(G, { x0: 0, x1: 240, y0: 0, y1: 1900, xl: 'A', yl: 'Eb (MeV)', xt: [50, 100, 150, 200] });
        P.g.strokeStyle = '#facc15'; P.g.lineWidth = 2; P.g.beginPath(); curve.forEach(([a, e], i) => { const y = P.Y(e * a); i ? P.g.lineTo(P.X(a), y) : P.g.moveTo(P.X(a), y); }); P.g.stroke();
        P.g.fillStyle = '#4ade80'; P.g.beginPath(); P.g.arc(P.X(A), P.Y(eb), 5, 0, 7); P.g.fill();
        H.text(P.g, 'Eb الكلية تزداد مع A', P.X(70), P.Y(1500), { s: 11, c: '#facc15' });
      },
    };
  }

  // =====================================================================  DECAY
  // [key, Z, A, daughter symbol, Q (MeV, for β: endpoint), half-life text, star]
  const DEC = {
    alpha: [['Ra226', 88, 226, 'Rn', 4.871, '1600 سنة'], ['Pu240', 94, 240, 'U', 5.256, '6561 سنة'], ['U238', 92, 238, 'Th', 4.270, '4.47×10⁹ سنة'], ['Po210', 84, 210, 'Pb', 5.407, '138 يوماً']],
    'beta-': [['Cu64', 29, 64, 'Zn', 0.579, '12.7 ساعة'], ['C14', 6, 14, 'N', 0.156, '5730 سنة'], ['Co60', 27, 60, 'Ni', 0.318, '5.27 سنة'], ['Sr90', 38, 90, 'Y', 0.546, '28.8 سنة'], ['Th234', 90, 234, 'Pa', 0.273, '24.1 يوماً']],
    'beta+': [['N13', 7, 13, 'C', 1.199, '9.97 دقيقة'], ['Na22', 11, 22, 'Ne', 0.546, '2.6 سنة'], ['F18', 9, 18, 'O', 0.634, '110 دقيقة']],
    gamma: [['Ni60', 28, 60, 'Ni', 1.333, '0.7 ps'], ['Ba137', 56, 137, 'Ba', 0.662, '2.55 دقيقة'], ['Pu240', 94, 240, 'Pu', 0.0428, '—']],
    ec: [['Ca41', 20, 41, 'K', 0.421, '10⁵ سنة'], ['Fe55', 26, 55, 'Mn', 0.231, '2.7 سنة']],
  };
  const TYPN = { alpha: 'انحلال الفا α', 'beta-': 'انحلال بيتا السالبة β⁻', 'beta+': 'انحلال بيتا الموجبة β⁺', gamma: 'انحلال كاما γ', ec: 'الأسر الإلكتروني' };
  const PART = { alpha: { q: 2, m: 3727.4, col: '#facc15', name: 'α' }, 'beta-': { q: -1, m: 0.511, col: '#38bdf8', name: 'β⁻' }, 'beta+': { q: 1, m: 0.511, col: '#f472b6', name: 'β⁺' }, gamma: { q: 0, m: 0, col: '#a78bfa', name: 'γ' }, ec: { q: 0, m: 0, col: '#94a3b8', name: 'ν' } };
  // mass attenuation μ/ρ (cm²/g) at E = 0.05,0.1,0.5,1,2 MeV  (NIST XCOM)
  const MU = { paper: [0.227, 0.171, 0.0969, 0.0707, 0.0494], al: [0.368, 0.170, 0.0840, 0.0615, 0.0432], pb: [8.04, 5.55, 0.161, 0.0710, 0.0461] };
  const MUE = [0.05, 0.1, 0.5, 1, 2];
  function muRho(mat, E) {
    const t = MU[mat]; E = clamp(E, 0.03, 2); if (E <= MUE[0]) return t[0] * Math.pow(E / MUE[0], -2.8);
    for (let i = 0; i < 4; i++) if (E <= MUE[i + 1]) { const f = Math.log(E / MUE[i]) / Math.log(MUE[i + 1] / MUE[i]); return Math.exp(Math.log(t[i]) + f * (Math.log(t[i + 1]) - Math.log(t[i]))); }
    return t[4];
  }
  const ABS = { none: ['بلا حاجز', 0, 0, ''], paper: ['ورق (0.1 mm للطبقة)', 0.01, 0.8, '#e7e5e4'], al: ['ألمنيوم (1 mm للطبقة)', 0.1, 2.7, '#cbd5e1'], pb: ['رصاص (5 mm للطبقة)', 0.5, 11.35, '#64748b'] };
  const betaRange = E => E <= 0 ? 0 : E < 2.5 ? 0.412 * Math.pow(E, 1.265 - 0.0954 * Math.log(E)) : 0.530 * E - 0.106; // g/cm²
  function betaSample(Emax) { // allowed spectrum shape (no Fermi function)
    for (let k = 0; k < 200; k++) { const E = Math.random() * Emax; const p = Math.sqrt(E * E + 1.022 * E), f = p * (E + 0.511) * (Emax - E) * (Emax - E); const fm = betaMaxCache(Emax); if (Math.random() * fm < f) return E; }
    return Emax / 3;
  }
  const bmc = {}; function betaMaxCache(Emax) { if (bmc[Emax]) return bmc[Emax]; let m = 0; for (let i = 1; i < 200; i++) { const E = Emax * i / 200, p = Math.sqrt(E * E + 1.022 * E); m = Math.max(m, p * (E + 0.511) * (Emax - E) * (Emax - E)); } return (bmc[Emax] = m * 1.05); }
  function mDecay(api, ui, pre) {
    let type = def(pre.type, null), nk = def(pre.nuclide ? String(pre.nuclide).replace(/[-\s]/g, '') : null, null);
    if (nk && !type) for (const t in DEC) if (DEC[t].some(d => d[0] === nk)) { type = t; break; }
    if (!DEC[type]) type = 'alpha';
    if (!nk || !DEC[type].some(d => d[0] === nk)) nk = DEC[type][0][0];
    const S = { type, nk, test: def(pre.test, 'B'), B: +def(pre.B, 0.6), E: +def(pre.E, 80), abs: def(pre.abs, 'paper'), layers: +def(pre.layers, 1), t: 0, cyc: 0, rate: 0 };
    let selN = null, sB = null, sE = null, sAbs = null, sL = null;
    const parts = [], hits = []; let cnt = [], acc = 0, flash = 0, emitted = null;
    ui.select('نوع الانحلال', Object.keys(TYPN).map(k => [k, TYPN[k]]), S.type, k => { S.type = k; if (selN) { fillN(); S.nk = DEC[k][0][0]; selN.set(S.nk); } reset(); });
    selN = ui.select('النواة الأم', DEC[S.type].map(d => [d[0], d[0].replace(/\d+/, '') + '-' + d[2] + '  (T½ ' + d[5] + ')']), S.nk, k => { S.nk = k; reset(); });
    function fillN() { const s = selN.el.querySelector('select'); s.innerHTML = ''; DEC[S.type].forEach(d => { const o = document.createElement('option'); o.value = d[0]; o.textContent = d[0].replace(/\d+/, '') + '-' + d[2] + '  (T½ ' + d[5] + ')'; s.appendChild(o); }); }
    const rb = ui.row(); ui.button(rb, '☢ انحلال الآن', 'gold', () => { S.cyc = 0; }); ui.button(rb, '🧹 امسح الشاشة', '', () => { hits.length = 0; cnt = []; });
    const selT = ui.select('التجربة', [['B', 'في مجال مغناطيسي (×)'], ['E', 'بين صفيحتين مشحونتين'], ['abs', 'قدرة الاختراق (حواجز)']], S.test, k => { S.test = k; vis(); hits.length = 0; parts.length = 0; });
    sB = ui.slider('كثافة الفيض المغناطيسي B', 0, 2, 0.01, S.B, v => v.toFixed(2) + ' T', v => { S.B = v; });
    sE = ui.slider('المجال الكهربائي E', 0, 150, 1, S.E, v => v + ' kV/cm', v => { S.E = v; });
    sAbs = ui.select('مادة الحاجز', Object.keys(ABS).map(k => [k, ABS[k][0]]), S.abs, k => { S.abs = k; cnt = []; });
    sL = ui.slider('عدد الطبقات', 0, 10, 1, S.layers, v => String(v), v => { S.layers = v; cnt = []; });
    function vis() { if (!sL) return; sB.el.style.display = S.test === 'B' ? '' : 'none'; sE.el.style.display = S.test === 'E' ? '' : 'none'; sAbs.el.style.display = sL.el.style.display = S.test === 'abs' ? '' : 'none'; }
    vis(); void selT;
    const M = ui.meters([['par', 'النواة الأم (Z , A)'], ['dau', 'النواة الوليدة (Z , A)'], ['Q', 'طاقة الانحلال Q (MeV)'], ['K', 'KE الجسيم (MeV)'], ['Kr', 'KE ارتداد الوليدة (MeV)'], ['v', 'سرعة الجسيم v/c'], ['cr', 'معدل العد في الكاشف (عدّة/s)', 1]]);
    const G = ui.graph();
    ui.note('<b>α</b>: أكبر قدرة على التأين وأقل اختراقاً (يوقفها الورق). <b>β⁻</b>: أقل تأيناً وأكثر اختراقاً (يوقفها الألمنيوم). <b>γ</b>: الأقل تأيناً والأكبر اختراقاً، لا تنحرف في المجالين لأنها متعادلة، ويُضعفها الرصاص.<br>في المجال: α تنحرف باتجاه يدل على أنها <b>موجبة</b>، و β⁻ بالاتجاه المعاكس (<b>سالبة</b>)، و β⁻ تنحرف أكثر لصغر زخمها.');
    function reset() { parts.length = 0; hits.length = 0; cnt = []; S.cyc = 0; }
    const nd = () => DEC[S.type].find(d => d[0] === S.nk) || DEC[S.type][0];
    function daughter() { const d = nd(); const Z = d[1], A = d[2]; if (S.type === 'alpha') return [Z - 2, A - 4]; if (S.type === 'beta-') return [Z + 1, A]; if (S.type === 'beta+' || S.type === 'ec') return [Z - 1, A]; return [Z, A]; }
    function sampleKE() { const d = nd(); if (S.type === 'alpha') return d[4] * (d[2] - 4) / d[2]; if (S.type === 'beta-' || S.type === 'beta+') return betaSample(d[4]); return d[4]; }
    const pc = (KE, m) => m ? Math.sqrt(KE * KE + 2 * KE * m) : KE; // MeV/c
    const pv = (KE, m) => m ? KE * (KE + 2 * m) / (KE + m) : KE;
    // geometry in cm: source exit x=0, field 1..7, screen at 12 ; absorber at 5, GM at 11
    const FX1 = 1, FX2 = 7, XS = 12, GAP = 2.6;
    function transmit(KE) { // does this particle pass the absorber stack?
      const a = ABS[S.abs], t = a[1] * a[2] * S.layers; if (S.abs === 'none' || S.layers === 0) return true;
      if (S.type === 'alpha') { const Rair = 0.31 * Math.pow(KE, 1.5), Am = S.abs === 'paper' ? 8 : S.abs === 'al' ? 27 : 207; return 0.56 * Math.cbrt(Am) * Rair * 1e-3 > t; }
      if (S.type === 'beta-' || S.type === 'beta+') return betaRange(KE) > t;
      if (S.type === 'gamma') return Math.random() < Math.exp(-muRho(S.abs, KE) * t);
      return true; // neutrino
    }
    function transCurve(L) { // theoretical transmission for L layers
      const a = ABS[S.abs], t = a[1] * a[2] * L, d = nd(); if (S.abs === 'none' || L === 0) return S.type === 'ec' ? 0 : 1;
      if (S.type === 'alpha') { const KE = d[4] * (d[2] - 4) / d[2], Rair = 0.31 * Math.pow(KE, 1.5), Am = S.abs === 'paper' ? 8 : S.abs === 'al' ? 27 : 207; return 0.56 * Math.cbrt(Am) * Rair * 1e-3 > t ? 1 : 0; }
      if (S.type === 'beta-' || S.type === 'beta+') { let s = 0, sp = 0; for (let i = 1; i < 100; i++) { const E = d[4] * i / 100, p = Math.sqrt(E * E + 1.022 * E), f = p * (E + 0.511) * (d[4] - E) * (d[4] - E); s += f; if (betaRange(E) > t) sp += f; } return sp / s; }
      if (S.type === 'gamma') return Math.exp(-muRho(S.abs, d[4]) * t);
      return 0;
    }
    function spawn() {
      const KE = sampleKE(), P = PART[S.type], m = P.m;
      const p = { KE, s: 0, q: P.q, m, alive: true, y0: (Math.random() - 0.5) * 0.25, done: false, col: P.col, nu: S.type === 'ec' };
      if (S.test === 'B' && P.q && S.B > 0) p.r = pc(KE, m) / (3 * Math.abs(P.q) * S.B); // cm
      if (S.test === 'E' && P.q && S.E > 0) p.a = Math.abs(P.q) * S.E / (2000 * pv(KE, m)); // y = a x²
      p.sg = Math.sign(P.q);
      if (S.test === 'abs') p.pass = transmit(KE);
      p.v = S.type === 'alpha' ? 4 : S.type === 'gamma' || S.type === 'ec' ? 11 : 6 + 4 * Math.min(1, KE);
      parts.push(p);
    }
    function pos(p) { // returns [x,y] in cm, flags
      const s = p.s; if (s < FX1 || S.test === 'abs' || !p.q || (S.test === 'B' && !p.r) || (S.test === 'E' && !p.a)) return [s, p.y0];
      if (S.test === 'B') {
        const r = p.r, L = FX2 - FX1, u = s - FX1;
        if (r <= L) { const th = u / r; if (th > Math.PI * 1.05) return [FX1 + r * Math.sin(Math.PI), p.y0 + p.sg * 2 * r, 1]; return [FX1 + r * Math.sin(th), p.y0 + p.sg * r * (1 - Math.cos(th))]; }
        const thE = Math.asin(L / r), sE = r * thE;
        if (u < sE) { const th = u / r; return [FX1 + r * Math.sin(th), p.y0 + p.sg * r * (1 - Math.cos(th))]; }
        const yE = p.y0 + p.sg * r * (1 - Math.cos(thE)), k = u - sE; return [FX2 + k * Math.cos(thE), yE + p.sg * k * Math.sin(thE)];
      }
      const u = s - FX1, L = FX2 - FX1;
      if (u < L) return [s, p.y0 + p.sg * p.a * u * u];
      return [s, p.y0 + p.sg * (p.a * L * L + 2 * p.a * L * (u - L))];
    }
    return {
      step(dt) {
        S.t += dt; S.cyc += dt; if (S.cyc > 3.4) S.cyc = 0;
        if (S.cyc >= 0.8 && S.cyc - dt < 0.8) { emitted = { KE: sampleKE() }; flash = 1; }
        flash = Math.max(0, flash - dt * 1.5);
        acc += dt * 7; while (acc > 1) { acc--; spawn(); }
        for (const p of parts) {
          if (p.done) { p.fade -= dt; continue; }
          p.s += p.v * dt; const xy = pos(p); p.x = xy[0]; p.y = xy[1];
          if (S.test === 'abs') {
            const xa = 5, th = Math.max(0.15, S.layers * 0.18);
            if (!p.pass && p.x >= xa + (S.layers ? th * 0.3 : 0) && S.layers > 0 && S.abs !== 'none') { p.done = true; p.fade = 0.4; p.stop = 1; }
            else if (p.x >= 11) { p.done = true; p.fade = 0.3; if (!p.nu) cnt.push(S.t); }
          } else {
            if (Math.abs(p.y) > GAP && p.x > FX1 && p.x < FX2 + 0.01) { p.done = true; p.fade = 0.4; p.stop = 1; }
            else if (xy[2]) { p.done = true; p.fade = 0.4; p.stop = 1; }
            else if (p.x >= XS) { p.done = true; p.fade = 0.4; if (!p.nu && Math.abs(p.y) < 4) { hits.push([p.y, p.col]); if (hits.length > 600) hits.shift(); cnt.push(S.t); } }
            else if (Math.abs(p.y) > 4.5) { p.done = true; p.fade = 0.2; }
          }
        }
        for (let i = parts.length - 1; i >= 0; i--) if (parts[i].done && parts[i].fade <= 0) parts.splice(i, 1);
        while (cnt.length && cnt[0] < S.t - 4) cnt.shift();
        S.rate += (cnt.length / Math.min(4, Math.max(0.5, S.t)) - S.rate) * Math.min(1, dt * 2);
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const bot = botPad(w), wide = w >= 640, d = nd(), [Zd, Ad] = daughter(), P = PART[S.type];
        const Zp = d[1], Ap = d[2];
        let db, ab; // decay box, apparatus box
        if (wide) { db = [10, 52, w * 0.34, h - bot - 62]; ab = [w * 0.34 + 20, 52, w * 0.66 - 30, h - bot - 62]; }
        else { db = [8, 98, w - 16, (h - bot - 98) * 0.42]; ab = [8, db[1] + db[3] + 8, w - 16, (h - bot) - db[1] - db[3] - 16]; }
        // equation on top
        const part = S.type === 'alpha' ? { Z: 2, A: 4, s: 'He', c: P.col } : S.type === 'beta-' ? { Z: -1, A: 0, s: 'e', c: P.col } : S.type === 'beta+' ? { Z: 1, A: 0, s: 'e', c: P.col } : S.type === 'gamma' ? { Z: 0, A: 0, s: 'γ', c: P.col } : { Z: 0, A: 0, s: 'ν', c: P.col };
        const items = [{ Z: Zp, A: Ap, s: d[0].replace(/\d+/, ''), star: S.type === 'gamma' }];
        if (S.type === 'ec') items.push('+', { Z: -1, A: 0, s: 'e', c: '#38bdf8' });
        items.push('→', { Z: Zd, A: Ad, s: d[3], c: '#86efac', cZ: Zd !== Zp ? '#4ade80' : null, cA: Ad !== Ap ? '#4ade80' : null }, '+', part);
        if (S.type === 'beta-') items.push('+', { Z: 0, A: 0, s: 'ν̄', c: '#94a3b8' }); if (S.type === 'beta+') items.push('+', { Z: 0, A: 0, s: 'ν', c: '#94a3b8' });
        eqFit(g, wide ? w * 0.4 : w / 2, wide ? 28 : 60, items, wide ? 26 : 20, wide ? w * 0.62 : w - 20);
        if (!wide) H.text(g, TYPN[S.type] + '، عمر النصف ' + d[5], w / 2, 86, { s: 12, c: '#9fb0e8' });
        // ---- decay illustration
        panelBox(g, db[0], db[1], db[2], db[3], wide ? TYPN[S.type] + '، عمر النصف ' + d[5] : '');
        const ncx = db[0] + db[2] * (wide ? 0.38 : 0.3), ncy = db[1] + db[3] * 0.52, Rn = Math.min(db[3] * 0.24, db[2] * 0.17, 60);
        const c = S.cyc, before = c < 0.8, tt = Math.max(0, c - 0.8);
        const Rd = Rn * Math.cbrt(Ad / Ap);
        if (before) {
          drawNucleus(g, ncx, ncy, Zp, Ap, Rn, { t: S.t, jit: S.type === 'alpha' ? 1.5 : 0.6, glow: S.type === 'gamma' ? '#a78bfa' : null });
          H.text(g, 'النواة الأم' + (S.type === 'gamma' ? ' (متهيجة *)' : ''), ncx, ncy + Rn + 16, { s: 12, c: '#cbd5ff' });
        } else {
          const recV = S.type === 'alpha' ? 4 / Ad : 0.0; const dx = -Math.min(db[2] * 0.12, tt * 360 * recV * 2.2);
          drawNucleus(g, ncx + dx, ncy, Zd, Ad, Rd, { t: S.t, jit: 0.4 });
          H.text(g, 'النواة الوليدة ' + sup(Ad) + d[3], ncx + dx, ncy + Rn + 16, { s: 12, c: '#86efac' });
          if (S.type === 'alpha' && tt < 1.6) H.arrow(g, ncx + dx - Rd - 4, ncy, ncx + dx - Rd - 4 - 22, ncy, '#86efac', 2, 6);
          // emitted particle
          const ex = ncx + Rn + tt * (S.type === 'alpha' ? 130 : 230), ey = ncy - tt * (S.type === 'alpha' ? 10 : 25);
          if (ex < db[0] + db[2] - 8) {
            if (S.type === 'alpha') { ball(g, ex - 4, ey - 4, 5, 'p'); ball(g, ex + 4, ey + 4, 5, 'p'); ball(g, ex + 4, ey - 4, 5, 'n'); ball(g, ex - 4, ey + 4, 5, 'n'); H.text(g, 'α', ex, ey - 16, { s: 14, c: P.col }); H.arrow(g, ex + 12, ey, ex + 34, ey - 2, P.col, 2, 6); }
            else if (S.type === 'gamma') { g.save(); g.strokeStyle = P.col; g.lineWidth = 2.5; g.shadowColor = P.col; g.shadowBlur = 8; g.beginPath(); for (let i = -20; i <= 20; i++) { const yy = ey + Math.sin(i * 0.9) * 6 * Math.exp(-i * i / 200); i === -20 ? g.moveTo(ex + i, yy) : g.lineTo(ex + i, yy); } g.stroke(); g.restore(); H.text(g, 'γ  E = hf', ex, ey - 16, { s: 13, c: P.col, dir: 'ltr' }); }
            else if (S.type === 'ec') { H.text(g, 'ν', ex, ey, { s: 15, c: '#94a3b8', dir: 'ltr' }); }
            else { g.beginPath(); g.arc(ex, ey, 4.5, 0, 7); g.fillStyle = P.col; g.shadowColor = P.col; g.shadowBlur = 10; g.fill(); g.shadowBlur = 0; H.text(g, P.name, ex, ey - 15, { s: 13, c: P.col, dir: 'ltr' }); }
            if (S.type === 'beta-' || S.type === 'beta+') { const nx = ncx + Rn + tt * 160, ny = ncy + tt * 70; line(g, [[ncx + Rn * 0.7, ncy + Rn * 0.3], [nx, ny]], 'rgba(148,163,184,.6)', 1.5, [4, 4]); H.text(g, S.type === 'beta-' ? 'ν̄' : 'ν', nx + 8, ny + 6, { s: 13, c: '#94a3b8', dir: 'ltr' }); }
          }
          if (flash > 0) { g.beginPath(); g.arc(ncx, ncy, Rn * (1 + (1 - flash) * 0.8), 0, 7); g.strokeStyle = `rgba(250,204,21,${flash})`; g.lineWidth = 3; g.stroke(); }
        }
        // inner process note
        const proc = { alpha: ['⁴₂He  (2p + 2n)', 'ينقص A بمقدار 4 و Z بمقدار 2'], 'beta-': ['n → p + β⁻ + ν̄', 'يزداد Z بواحد ويبقى A ثابتاً'], 'beta+': ['p → n + β⁺ + ν', 'يقل Z بواحد ويبقى A ثابتاً'], gamma: ['X* → X + γ', 'لا يتغير Z ولا A'], ec: ['p + e⁻ → n + ν', 'يقل Z بواحد ويبقى A ثابتاً'] }[S.type];
        if (wide) H.text(g, proc[0], db[0] + db[2] / 2, db[1] + db[3] - 34, { s: 13, c: '#fde68a', dir: 'ltr' });
        H.text(g, wide ? proc[1] : proc[0] + '   ' , db[0] + db[2] / 2, db[1] + db[3] - 14, { s: wide ? 12 : 11, c: '#fde68a', dir: wide ? 'rtl' : 'ltr' });
        // ---- apparatus
        panelBox(g, ab[0], ab[1], ab[2], ab[3], S.test === 'abs' ? 'قدرة الاختراق' : S.test === 'B' ? 'الانحراف في مجال مغناطيسي' : 'الانحراف في مجال كهربائي');
        const sc = Math.min((ab[2] - 60) / 13.2, (ab[3] - 40) / 10.5), ox = ab[0] + 36, oy = ab[1] + ab[3] / 2 + 8;
        const Xc = x => ox + x * sc, Yc = y => oy - y * sc;
        // source: lead block with channel
        g.fillStyle = '#475569'; g.fillRect(ox - 30, oy - 22, 30, 44); g.fillStyle = '#0b1022'; g.fillRect(ox - 30, oy - 3, 30, 6);
        g.beginPath(); g.arc(ox - 22, oy, 4, 0, 7); g.fillStyle = P.col; g.fill(); H.text(g, 'مصدر', ox - 15, oy + 34, { s: 11, c: '#cbd5ff' });
        if (S.test === 'B') {
          g.fillStyle = 'rgba(99,102,241,.10)'; g.fillRect(Xc(FX1), Yc(GAP), (FX2 - FX1) * sc, 2 * GAP * sc);
          if (S.B > 0) for (let x = FX1 + 0.5; x < FX2; x += 1) for (let y = -GAP + 0.5; y < GAP; y += 1) H.text(g, '×', Xc(x), Yc(y), { s: 12, c: `rgba(165,180,252,${0.25 + 0.4 * S.B / 2})`, dir: 'ltr' });
          H.text(g, `B = ${S.B.toFixed(2)} T (نحو الداخل ×)`, Xc((FX1 + FX2) / 2), Yc(GAP) - 10, { s: 11, c: '#a5b4fc' });
        } else if (S.test === 'E') {
          g.fillStyle = '#ef4444'; g.fillRect(Xc(FX1), Yc(-GAP), (FX2 - FX1) * sc, 6); g.fillStyle = '#3b82f6'; g.fillRect(Xc(FX1), Yc(GAP) - 6, (FX2 - FX1) * sc, 6);
          for (let x = FX1 + 0.5; x < FX2; x += 1) { H.text(g, '−', Xc(x), Yc(GAP) - 16, { s: 14, c: '#93c5fd' }); H.text(g, '+', Xc(x), Yc(-GAP) + 18, { s: 14, c: '#fca5a5' }); if (S.E > 0) H.arrow(g, Xc(x), Yc(-GAP) - 6, Xc(x), Yc(-GAP) - 6 - Math.min(2 * GAP * sc - 20, 10 + S.E / 150 * 40), 'rgba(253,230,138,.35)', 1, 5); }
          H.text(g, `E = ${S.E} kV/cm`, Xc((FX1 + FX2) / 2), Yc(-GAP) + 34, { s: 11, c: '#fde68a', dir: 'ltr' });
        } else {
          const a = ABS[S.abs], th = Math.max(0.15, S.layers * 0.18);
          if (S.abs !== 'none' && S.layers > 0) { g.fillStyle = a[3]; g.fillRect(Xc(5), Yc(2.4), th * sc, 4.8 * sc); H.text(g, a[0].split(' ')[0] + ' × ' + S.layers, Xc(5) + th * sc / 2, Yc(2.4) - 10, { s: 11, c: '#e8ecff' }); }
          // GM tube
          g.fillStyle = '#1e293b'; H.rr(g, Xc(11), Yc(0.9), 1.9 * sc, 1.8 * sc, 8); g.fill(); g.strokeStyle = '#4ade80'; g.lineWidth = 2; g.stroke();
          H.text(g, 'عدّاد كايكر', Xc(11) + 0.95 * sc, Yc(-0.9) + 14, { s: 11, c: '#4ade80' });
          if (cnt.length && S.t - cnt[cnt.length - 1] < 0.08) { g.beginPath(); g.arc(Xc(11.95), Yc(0), 0.8 * sc, 0, 7); g.fillStyle = 'rgba(74,222,128,.5)'; g.fill(); }
          H.text(g, S.rate.toFixed(1) + ' /s', Xc(11.95), Yc(0), { s: 12, c: '#fff', dir: 'ltr' });
        }
        if (S.test !== 'abs') { // screen
          g.fillStyle = '#1e293b'; g.fillRect(Xc(XS), Yc(4), 8, 8 * sc); g.strokeStyle = '#4ade80'; g.strokeRect(Xc(XS), Yc(4), 8, 8 * sc);
          for (const hh of hits) { g.fillStyle = hh[1]; g.globalAlpha = 0.5; g.fillRect(Xc(XS) + 1, Yc(hh[0]) - 1, 6, 2); } g.globalAlpha = 1;
          H.text(g, 'شاشة', Xc(XS) + 4, Yc(-4) + 12, { s: 11, c: '#4ade80' });
          line(g, [[Xc(0), Yc(0)], [Xc(XS), Yc(0)]], 'rgba(148,163,184,.25)', 1, [3, 5]);
        }
        for (const p of parts) {
          if (p.x === undefined) continue; const x = Xc(p.x), y = Yc(p.y); g.globalAlpha = p.done ? Math.max(0, p.fade / 0.4) : 1;
          if (p.nu) H.text(g, 'ν', x, y, { s: 12, c: '#94a3b8', dir: 'ltr' });
          else if (S.type === 'gamma') { g.strokeStyle = p.col; g.lineWidth = 2; g.beginPath(); for (let i = -7; i <= 7; i++) { const yy = y + Math.sin(i * 1.3 + S.t * 30) * 3; i === -7 ? g.moveTo(x + i, yy) : g.lineTo(x + i, yy); } g.stroke(); }
          else { g.beginPath(); g.arc(x, y, S.type === 'alpha' ? 4.5 : 3, 0, 7); g.fillStyle = p.col; g.fill(); }
          if (p.stop) { g.beginPath(); g.arc(x, y, 6 + (0.4 - p.fade) * 20, 0, 7); g.strokeStyle = 'rgba(251,146,60,.7)'; g.lineWidth = 1.5; g.stroke(); }
          g.globalAlpha = 1;
        }
        // meters
        const KEp = emitted ? emitted.KE : sampleKE();
        M.par.textContent = `${Zp} , ${Ap}`; M.dau.textContent = `${Zd} , ${Ad}`; M.Q.textContent = d[4].toFixed(3);
        M.K.textContent = S.type === 'ec' ? '—' : (S.type === 'beta-' || S.type === 'beta+' ? '0 → ' + d[4].toFixed(3) : KEp.toFixed(3));
        M.Kr.textContent = S.type === 'alpha' ? (d[4] * 4 / Ap).toFixed(3) : '≈ 0';
        const vc = P.m ? Math.sqrt(1 - 1 / Math.pow(1 + (S.type === 'alpha' ? KEp : d[4]) / P.m, 2)) : 1;
        M.v.textContent = (S.type === 'beta-' || S.type === 'beta+' ? 'حتى ' : '') + vc.toFixed(3); M.cr.textContent = S.rate.toFixed(1);
        // caption
        let cp;
        if (S.test === 'abs') {
          const tr = transCurve(S.layers);
          if (S.type === 'ec') cp = 'في الأسر الإلكتروني لا يخرج من النواة جسيم مشحون؛ يخرج <b>نيوترينو</b> فقط، وهو يخترق كل الحواجز ولا يتفاعل مع العداد، لذلك القراءة صفر.';
          else if (S.abs === 'none' || S.layers === 0) cp = `بلا حاجز: كل الجسيمات تصل إلى عداد كايكر. أضف طبقات من الورق أو الألمنيوم أو الرصاص وقارن قدرة الاختراق.`;
          else if (S.type === 'alpha') cp = tr > 0 ? 'جسيمات الفا تعبر؟ لا يحدث هذا إلا بلا حاجز.' : `جسيمات <b>الفا</b> (KE ≈ ${KEp.toFixed(1)} MeV) تتوقف كلها في ${ABS[S.abs][0].split(' ')[0]}: شحنتها +2e وكتلتها كبيرة فتؤين الوسط بشدة وتفقد طاقتها بسرعة، فهي <b>الأقل اختراقاً</b> (لا تخترق الورق ولا جلد الإنسان).`;
          else if (S.type === 'gamma') cp = `أشعة <b>كاما</b> (${d[4]} MeV) متعادلة، فتأيينها ضعيف و<b>اختراقها أكبر</b>: يعبر منها ${(tr * 100).toFixed(0)}% بقانون التوهين I = I₀e<sup>−μx</sup>. الرصاص يُضعفها كثيراً لكثافته الكبيرة، والورق والألمنيوم لا يؤثران تقريباً.`;
          else cp = `جسيمات <b>بيتا</b> طاقاتها موزعة من 0 إلى ${d[4]} MeV؛ يعبر منها ${(tr * 100).toFixed(0)}% فقط. الورق يوقف البطيئة منها، و<b>بضعة ملمترات من الألمنيوم توقفها كلها</b>: اختراقها أكبر من الفا وأقل من كاما.`;
        } else {
          const fld = S.test === 'B' ? S.B > 0 : S.E > 0;
          if (!fld) cp = 'لا يوجد مجال: كل الجسيمات تسير بخط مستقيم. زد المجال وراقب اتجاه الانحراف ومقداره.';
          else if (S.type === 'alpha') cp = S.test === 'B' ? `جسيمات <b>الفا</b> تنحرف نحو الأعلى (قوة q v × B على شحنة موجبة) لكن بنصف قطر كبير r = p/qB = ${(pc(KEp, P.m) / (6 * S.B)).toFixed(1)} cm لأن <b>زخمها كبير</b> (كتلتها كبيرة).` : `جسيمات <b>الفا</b> تنحرف نحو الصفيحة <b>السالبة</b>، فهي موجبة الشحنة (+2e)، وانحرافها صغير لأن طاقتها الحركية كبيرة.`;
          else if (S.type === 'beta-') cp = `جسيمات <b>β⁻</b> تنحرف بعكس الفا (نحو ${S.test === 'E' ? 'الصفيحة الموجبة' : 'الأسفل'}) فهي <b>سالبة</b>، وانحرافها كبير لصغر زخمها، و<b>تتوزع على الشاشة</b> لأن طاقاتها مختلفة (طيف مستمر يتقاسم فيه الإلكترون ومضاد النيوترينو الطاقة).`;
          else if (S.type === 'beta+') cp = `جسيمات <b>β⁺</b> (البوزترونات) تنحرف بنفس اتجاه الفا فهي <b>موجبة</b>، لكن انحرافها أكبر بكثير لصغر كتلتها.`;
          else if (S.type === 'gamma') cp = 'أشعة <b>كاما</b> لا تنحرف إطلاقاً في المجال الكهربائي أو المغناطيسي لأنها <b>متعادلة</b> (فوتونات بلا شحنة ولا كتلة سكونية).';
          else cp = 'الأسر الإلكتروني: النواة تأسر إلكتروناً مدارياً داخلياً فيقل Z بواحد ويخرج <b>نيوترينو</b> متعادل لا ينحرف ولا يُكشف بالشاشة.';
        }
        capFit(api, cp, w);
        // graph
        if (S.test === 'abs') {
          const Pp = H.plot(G, { x0: 0, x1: 10, y0: 0, y1: 1.1, xl: 'طبقات', yl: 'النافذ / الساقط', xt: [2, 4, 6, 8, 10] });
          Pp.g.strokeStyle = P.col; Pp.g.lineWidth = 2.5; Pp.g.beginPath(); for (let L = 0; L <= 10; L += 0.25) { const y = Pp.Y(transCurve(L)); L ? Pp.g.lineTo(Pp.X(L), y) : Pp.g.moveTo(Pp.X(L), y); } Pp.g.stroke();
          Pp.g.fillStyle = '#fff'; Pp.g.beginPath(); Pp.g.arc(Pp.X(S.layers), Pp.Y(Math.min(1.1, S.rate / 7)), 5, 0, 7); Pp.g.fill();
        } else {
          const bins = new Array(32).fill(0); hits.forEach(hh => { const b = Math.floor((hh[0] + 4) / 8 * 32); if (b >= 0 && b < 32) bins[b]++; });
          const mx = Math.max(5, ...bins);
          const Pp = H.plot(G, { x0: -4, x1: 4, y0: 0, y1: mx * 1.1, xl: 'y على الشاشة (cm)', yl: 'عدد', xt: [-3, -2, -1, 1, 2, 3] });
          bins.forEach((v, i) => { const x0 = Pp.X(-4 + i * 0.25), x1 = Pp.X(-4 + (i + 1) * 0.25); Pp.g.fillStyle = P.col; Pp.g.fillRect(x0 + 1, Pp.Y(v), x1 - x0 - 2, Pp.Y(0) - Pp.Y(v)); });
        }
      },
    };
  }

  // =====================================================================  HALF-LIFE
  function mHalf(api, ui, pre) {
    const S = { T: clamp(+def(pre.T, 10), 1, 120), N0: clamp(Math.round(+def(pre.N0, 1000)), 50, 2000), t: 0, sp: 1, run: true };
    let alive, N, hist, dec = [], marks, flashes = [];
    function reset() { alive = new Uint8Array(S.N0).fill(1); N = S.N0; S.t = 0; hist = [[0, S.N0]]; dec = []; marks = []; flashes = []; }
    reset();
    ui.slider('عمر النصف T½', 1, 120, 1, S.T, v => v + ' s', v => { S.T = v; });
    ui.slider('عدد النوى الابتدائي N₀', 50, 2000, 50, S.N0, v => String(v), v => { S.N0 = v; reset(); });
    ui.select('سرعة الزمن', [['1', '×1 (حقيقي)'], ['2', '×2'], ['5', '×5'], ['10', '×10']], '1', k => { S.sp = +k; });
    const r = ui.row(); ui.button(r, '↺ عينة جديدة', 'go', () => reset()); ui.button(r, '⏭ قفزة T½', '', () => { jump = S.T; });
    const sel = ui.select('المخطط', [['N', 'N(t) عدد النوى المتبقية'], ['A', 'النشاط الإشعاعي A(t)'], ['ln', 'ln N مقابل t (خط مستقيم)']], 'N', k => { S.graph = k; }); void sel;
    const M = ui.meters([['t', 'الزمن t (s)'], ['N', 'النوى المتبقية N'], ['f', 'N/N₀'], ['th', 'المتوقع N₀e^(−λt)'], ['lam', 'ثابت الانحلال λ = 0.693/T½ (s⁻¹)'], ['A', 'النشاط A = λN (Bq)'], ['Am', 'النشاط المقاس (Bq)'], ['Te', 'T½ المقدَّر من البيانات (s)']]);
    const G = ui.graph();
    ui.note('كل نواة تنحل <b>عشوائياً</b>: لا نعرف متى تنحل نواة بعينها، لكن احتمال انحلالها في كل ثانية ثابت = λ. لذلك ينخفض العدد <b>أسياً</b>: <b>N = N₀ e<sup>−λt</sup></b> ، وبعد كل عمر نصف يبقى نصف العدد: N₀ → N₀/2 → N₀/4 → N₀/8.<br>λ = 0.693 / T½ ، والنشاط A = λN (بيكريل Bq = انحلال/ثانية).');
    let jump = 0;
    function evolve(dtt) {
      const lam = Math.LN2 / S.T, p = 1 - Math.exp(-lam * dtt);
      for (let i = 0; i < S.N0; i++) if (alive[i] && Math.random() < p) { alive[i] = 0; N--; dec.push(S.t + dtt * Math.random()); if (flashes.length < 80) flashes.push({ i, a: 1 }); }
      S.t += dtt;
      const k = Math.floor(S.t / S.T); while (marks.length < k && marks.length < 8) marks.push([S.T * (marks.length + 1), N]);
      if (!hist.length || S.t - hist[hist.length - 1][0] > Math.max(0.05, S.T / 60)) hist.push([S.t, N]);
    }
    return {
      step(dt) {
        if (jump > 0) { const st = Math.min(jump, S.T / 40); jump -= st; evolve(st); return; }
        if (N > 0 || S.t < 8 * S.T) { const tot = dt * S.sp, n = Math.ceil(tot / 0.05); for (let i = 0; i < n; i++) evolve(tot / n); }
        for (const f of flashes) f.a -= dt * 2.5; flashes = flashes.filter(f => f.a > 0);
        const win = Math.max(1, S.T / 5); while (dec.length && dec[0] < S.t - win) dec.shift();
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const bot = botPad(w), wide = w >= 640, lam = Math.LN2 / S.T, th = S.N0 * Math.exp(-lam * S.t);
        let gb, ib;
        if (wide) { gb = [10, 52, w * 0.56, h - bot - 62]; ib = [w * 0.56 + 20, 52, w * 0.44 - 30, h - bot - 62]; }
        else { gb = [8, 46, w - 16, (h - bot - 46) * 0.55]; ib = [8, gb[1] + gb[3] + 8, w - 16, (h - bot) - gb[1] - gb[3] - 16]; }
        if (wide) H.text(g, 'عينة مشعة: كل نقطة نواة — الصفراء لم تنحل بعد، الرمادية انحلت', w * 0.36, 24, { s: 14, c: '#e8ecff' });
        panelBox(g, gb[0], gb[1], gb[2], gb[3]);
        const n = S.N0, ar = (gb[2] - 20) / (gb[3] - 20), cols = Math.max(1, Math.round(Math.sqrt(n * ar))), rows = Math.ceil(n / cols);
        const cw = (gb[2] - 20) / cols, ch = (gb[3] - 20) / rows, rr = Math.max(1.2, Math.min(cw, ch) * 0.36);
        const fl = {}; flashes.forEach(f => { fl[f.i] = f.a; });
        for (let i = 0; i < n; i++) {
          const x = gb[0] + 10 + (i % cols + 0.5) * cw, y = gb[1] + 10 + (Math.floor(i / cols) + 0.5) * ch;
          g.fillStyle = alive[i] ? '#facc15' : '#475569'; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill();
          if (fl[i]) { g.beginPath(); g.arc(x, y, rr + 6 * (1 - fl[i]) + 2, 0, 7); g.strokeStyle = `rgba(248,113,113,${fl[i]})`; g.lineWidth = 1.5; g.stroke(); }
        }
        // info: bar + table + geiger
        panelBox(g, ib[0], ib[1], ib[2], ib[3], 'جدول أعمار النصف');
        const bx = ib[0] + 16, bw = ib[2] - 32; let y = ib[1] + 40;
        H.rr(g, bx, y, bw, 18, 6); g.fillStyle = '#1e293b'; g.fill(); H.rr(g, bx + bw * (1 - N / S.N0), y, bw * N / S.N0, 18, 6); g.fillStyle = '#facc15'; g.fill();
        H.text(g, `N/N₀ = ${(N / S.N0 * 100).toFixed(1)} %`, bx + bw / 2, y + 9, { s: 12, c: '#0b1022', dir: 'ltr' });
        y += 34; const rowsT = Math.min(6, Math.floor((ib[1] + ib[3] - y - 50) / 20));
        H.text(g, 'الزمن', bx + bw - 4, y, { s: 12, a: 'right', c: '#9fb0e8' }); H.text(g, 'المتوقع', bx + bw * 0.5, y, { s: 12, c: '#9fb0e8' }); H.text(g, 'المقاس', bx + 30, y, { s: 12, c: '#9fb0e8' });
        for (let k = 1; k <= rowsT; k++) {
          y += 20; const m = marks[k - 1];
          H.text(g, `${k} T½ = ${S.T * k} s`, bx + bw - 4, y, { s: 12, a: 'right', c: m ? '#e8ecff' : '#64748b', dir: 'ltr' });
          H.text(g, `N₀/${Math.pow(2, k)} = ${(S.N0 / Math.pow(2, k)).toFixed(0)}`, bx + bw * 0.5, y, { s: 12, c: m ? '#fde68a' : '#64748b', dir: 'ltr' });
          H.text(g, m ? String(m[1]) : '…', bx + 30, y, { s: 12, c: m ? '#4ade80' : '#64748b', dir: 'ltr' });
        }
        // geiger
        const gx = ib[0] + ib[2] / 2, gy = ib[1] + ib[3] - 26, recent = dec.length && S.t - dec[dec.length - 1] < 0.06;
        H.rr(g, gx - 70, gy - 14, 140, 28, 8); g.fillStyle = recent ? '#14532d' : '#0b1022'; g.fill(); g.strokeStyle = '#4ade80'; g.stroke();
        const win = Math.max(1, S.T / 5), Am = dec.length / Math.min(win, Math.max(0.2, S.t));
        H.text(g, 'عداد كايكر: ' + Am.toFixed(1) + ' انحلال/s', gx, gy, { s: 12, c: '#4ade80' });
        const Te = N > 0 && N < S.N0 && S.t > 0 ? S.t * Math.LN2 / Math.log(S.N0 / N) : NaN;
        M.t.textContent = S.t.toFixed(1); M.N.textContent = String(N); M.f.textContent = (N / S.N0).toFixed(3); M.th.textContent = th.toFixed(1);
        M.lam.textContent = lam.toFixed(4); M.A.textContent = (lam * N).toFixed(2); M.Am.textContent = Am.toFixed(2); M.Te.textContent = isFinite(Te) ? Te.toFixed(1) : '—';
        const k = Math.floor(S.t / S.T);
        capFit(api, N === 0 ? `انحلت كل النوى بعد ${S.t.toFixed(0)} ثانية. لاحظ أن آخر النوى عاشت طويلاً بالصدفة: الانحلال <b>عشوائي</b> لكل نواة وقانون الانحلال <b>إحصائي</b> للعدد الكبير.`
          : k < 1 ? `مضى ${S.t.toFixed(1)} ثانية، وعمر النصف ${S.T} ثانية. كل نواة صفراء لها احتمال λ = ${lam.toFixed(3)} في الثانية لأن تنحل، والنشاط الآن A = λN = <b>${(lam * N).toFixed(1)} Bq</b>.`
            : `بعد <b>${k} عمر نصف</b> (${(k * S.T)} ثانية) يُتوقع أن يبقى N₀/${Math.pow(2, k)} = ${(S.N0 / Math.pow(2, k)).toFixed(0)} نواة، والمقاس ${marks[k - 1] ? marks[k - 1][1] : N}. الفرق تذبذب إحصائي يقل كلما كبر N₀. النشاط يتناقص بنفس النسبة لأن A = λN.`, w);
        const gr = S.graph || 'N', x1 = Math.max(5 * S.T, S.t), xt = []; for (let i = 1; i <= Math.floor(x1 / S.T) && xt.length < 10; i++) xt.push(i * S.T);
        if (gr === 'ln') {
          const Pp = H.plot(G, { x0: 0, x1, y0: 0, y1: Math.log(S.N0) * 1.08, xl: 't (s)', yl: 'ln N', xt });
          line(Pp.g, [[Pp.X(0), Pp.Y(Math.log(S.N0))], [Pp.X(Math.min(x1, Math.log(S.N0) / lam)), Pp.Y(Math.max(0, Math.log(S.N0) - lam * Math.min(x1, Math.log(S.N0) / lam)))]], '#94a3b8', 2, [5, 4]);
          Pp.g.fillStyle = '#4ade80'; hist.forEach(([t, nn]) => { if (nn > 0) { Pp.g.fillRect(Pp.X(t) - 1.5, Pp.Y(Math.log(nn)) - 1.5, 3, 3); } });
          H.text(Pp.g, 'الميل = −λ', Pp.X(x1 * 0.6), Pp.Y(Math.log(S.N0) * 0.75), { s: 11, c: '#cbd5ff' });
        } else {
          const isA = gr === 'A', y1 = (isA ? lam * S.N0 : S.N0) * 1.08;
          const Pp = H.plot(G, { x0: 0, x1, y0: 0, y1, xl: 't (s)', yl: isA ? 'A (Bq)' : 'N', xt });
          const th2 = []; for (let i = 0; i <= 100; i++) { const t = x1 * i / 100, v = S.N0 * Math.exp(-lam * t) * (isA ? lam : 1); th2.push([Pp.X(t), Pp.Y(v)]); }
          line(Pp.g, th2, '#94a3b8', 2, [5, 4]);
          for (let k2 = 1; k2 <= 4; k2++) line(Pp.g, [[Pp.X(k2 * S.T), Pp.Y(0)], [Pp.X(k2 * S.T), Pp.Y(S.N0 * Math.pow(0.5, k2) * (isA ? lam : 1))], [Pp.X(0), Pp.Y(S.N0 * Math.pow(0.5, k2) * (isA ? lam : 1))]], 'rgba(253,230,138,.35)', 1, [2, 3]);
          Pp.g.strokeStyle = '#4ade80'; Pp.g.lineWidth = 2.2; Pp.g.beginPath(); hist.forEach(([t, nn], i) => { const v = nn * (isA ? lam : 1); i ? Pp.g.lineTo(Pp.X(t), Pp.Y(v)) : Pp.g.moveTo(Pp.X(t), Pp.Y(v)); }); Pp.g.stroke();
        }
      },
    };
  }

  // =====================================================================  FISSION / REACTOR
  const MODS = { water: ['ماء خفيف H₂O', 0.78, 2.4, 0.93, 0.45, 'rgba(56,130,246,.20)'], heavy: ['ماء ثقيل D₂O', 0.9, 0.04, 0.9, 0.7, 'rgba(99,102,241,.18)'], graphite: ['كرافيت (فيرمي 1942)', 0.88, 1.0, 0.95, 0.9, 'rgba(100,116,139,.30)'], none: ['بلا مهدئ (نيوترونات سريعة)', 0, 0, 0.62, 0, 'rgba(0,0,0,0)'] };
  function factors(e, rods, mod) {
    const m = MODS[mod];
    if (mod === 'none') { const phi = 1.2 * e / (1.45 * e + 0.11 * (1 - e) + 1e-9), fr = 1 / (1 + 0.4 * rods); return { fast: true, Pnl: m[3], phi, f: fr, fRod: 1 - fr, fMod: 0, p: 1, nu: 2.5, k: 2.5 * m[3] * phi * fr }; }
    const Sf = 681 * e + 2.7 * (1 - e), Sr = rods * 14, p = 1 - (1 - m[1]) * (1 - e) / 0.9928, phi = 585 * e / (Sf + 1e-12);
    const tot = Sf + m[2] + Sr, f = Sf / tot;
    return { fast: false, Pnl: m[3], p, f, fMod: m[2] / tot, fRod: Sr / tot, phi, nu: 2.5, eta: 2.43 * phi, k: 2.5 * m[3] * p * f * phi };
  }
  function mFission(api, ui, pre) {
    const S = { e: clamp(+def(pre.enrich, 3), 0, 100), rods: clamp(+def(pre.rods, 0.45), 0, 1), mod: def(pre.mod, 'water'), src: true, auto: false, t: 0, W: 1, state: 'run', energy: 0 };
    if (!MODS[S.mod]) S.mod = 'water';
    const neut = [], frag = [], hist = []; let cells = [], geo = null, srcAcc = 0, born = [], died = [], kmeas = 1, P = 0, Psm = 0, lastFis = 0;
    const sE = ui.slider('نسبة التخصيب (U-235)', 0, 100, 0.1, S.e, v => v.toFixed(1) + ' %', v => { S.e = v; cells = []; });
    const sR = ui.slider('إدخال قضبان السيطرة (الكادميوم/البورون)', 0, 1, 0.01, S.rods, v => Math.round(v * 100) + ' %', v => { S.rods = v; });
    ui.select('المهدئ (المبطئ)', Object.keys(MODS).map(k => [k, MODS[k][0]]), S.mod, k => { S.mod = k; });
    const r1 = ui.row();
    const bSrc = ui.button(r1, '', '', () => { S.src = !S.src; sync(); });
    const bAuto = ui.button(r1, '', '', () => { S.auto = !S.auto; sync(); });
    const r2 = ui.row();
    ui.button(r2, '⛔ إيقاف طارئ (أدخل القضبان)', 'warn', () => { S.auto = false; sR.set(1); sync(); });
    ui.button(r2, '↺ أعد تشغيل القلب', 'go', () => { neut.length = 0; frag.length = 0; S.W = 1; S.state = 'run'; hist.length = 0; S.energy = 0; });
    function sync() { bSrc.textContent = S.src ? '☢ مصدر نيوترونات: يعمل' : '☢ مصدر نيوترونات: متوقف'; bSrc.className = 'ph-btn ' + (S.src ? 'on' : ''); bAuto.textContent = S.auto ? '🤖 تحكم آلي: يعمل' : '🤖 تحكم آلي بالقضبان'; bAuto.className = 'ph-btn ' + (S.auto ? 'on' : ''); }
    sync();
    const M = ui.meters([['k', 'معامل التضاعف k (نظري)'], ['km', 'k المقاس'], ['n', 'عدد النيوترونات (نسبي)'], ['P', 'القدرة (% من الاسمية)'], ['eta', 'η (نيوترونات/امتصاص في الوقود)'], ['f', 'f الاستفادة الحرارية'], ['p', 'p احتمال الإفلات من الأسر'], ['E', 'الطاقة المتحررة (MeV)']]);
    cairo([M.E]);
    const G = ui.graph();
    ui.note('<span dir="ltr">¹n + ²³⁵U → ²³⁶U* → ¹⁴¹Ba + ⁹²Kr + 3 ¹n + 200 MeV</span><br><b>k = η ε p f · P</b>: إذا k &lt; 1 يخمد التفاعل، k = 1 تفاعل متسلسل <b>مسيطر عليه</b> (حرج)، k &gt; 1 ينمو أسياً: <b>غير مسيطر عليه</b> (أساس القنبلة الانشطارية).<br><b>المهدئ</b> يبطئ النيوترونات السريعة إلى حرارية (0.025 eV) لأن U-235 ينشطر بها بسهولة. <b>قضبان السيطرة</b> تمتص النيوترونات.');
    function layout(w, h) {
      const bot = botPad(w), wide = w >= 640;
      const core = wide ? [16, 84, w * 0.62, h - bot - 120] : [8, 84, w - 16, (h - bot - 84) * 0.7];
      const key = core.join(',') + S.e; if (geo && geo.key === key && cells.length) return;
      geo = { core, wide, key, bot };
      const sp = Math.max(20, Math.min(core[2], core[3]) / 11), nx = Math.floor((core[2] - 20) / sp), ny = Math.floor((core[3] - 20) / sp);
      const ox = core[0] + (core[2] - nx * sp) / 2 + sp / 2, oy = core[1] + (core[3] - ny * sp) / 2 + sp / 2;
      cells = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) cells.push({ x: ox + i * sp, y: oy + j * sp, k: 8, t: 0, ev: '' });
      const n5 = S.e <= 0 ? 0 : Math.max(4, Math.round(cells.length * S.e / 100));
      const idx = cells.map((_, i) => i).sort(() => Math.random() - 0.5); for (let i = 0; i < n5 && i < idx.length; i++) cells[idx[i]].k = 5;
      geo.sp = sp; geo.nr = Math.max(2, Math.min(5, nx >> 1));
      geo.rodX = []; for (let r = 0; r < geo.nr; r++) geo.rodX.push(core[0] + core[2] * (r + 1) / (geo.nr + 1));
    }
    const rodLen = () => geo.core[3] * S.rods;
    function nearest(x, y, kind) { let b = null, bd = 1e18; for (const c of cells) if (c.k === kind && !c.ev) { const d = (c.x - x) * (c.x - x) + (c.y - y) * (c.y - y); if (d < bd) { bd = d; b = c; } } return b; }
    function birth(x, y) {
      const F = factors(S.e / 100, S.rods, S.mod), a = Math.random() * 6.283, n = { x, y, vx: Math.cos(a), vy: Math.sin(a), fast: true, age: 0, fate: '', tgt: null };
      let r = Math.random();
      if (r < 1 - F.Pnl) n.fate = 'leak';
      else if (F.fast) { r = Math.random(); n.fate = r < F.fRod ? 'rod' : Math.random() < F.phi ? 'fis' : 'cap'; n.tAct = 0.4 + Math.random() * 0.9; }
      else {
        if (Math.random() > F.p) { n.fate = 'res'; n.tAct = 0.15 + Math.random() * MODS[S.mod][4]; }
        else { r = Math.random(); n.fate = r < F.fRod ? 'rod' : r < F.fRod + F.fMod ? 'mod' : Math.random() < F.phi ? 'fis' : 'cap'; n.tAct = MODS[S.mod][4] + 0.3 + Math.random() * 1.0; }
      }
      born.push(S.t); neut.push(n);
    }
    function fission(c) {
      c.ev = 'fis'; c.t = 1.4; lastFis = S.t; S.energy += 200 * S.W;
      const a = Math.random() * 6.283; frag.push({ x: c.x, y: c.y, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, s: 'Ba', t: 1 }, { x: c.x, y: c.y, vx: -Math.cos(a) * 80, vy: -Math.sin(a) * 80, s: 'Kr', t: 1 });
      const nn = Math.random() < 0.5 ? 3 : 2; for (let i = 0; i < nn; i++) birth(c.x, c.y);
    }
    return {
      step(dt) {
        if (!geo) return; S.t += dt;
        if (S.state !== 'run') { for (const f of frag) f.t -= dt; return; }
        const F = factors(S.e / 100, S.rods, S.mod), [cx0, cy0, cw, ch] = geo.core;
        if (S.src) { srcAcc += dt * 2.5 / S.W; while (srcAcc > 1) { srcAcc--; birth(cx0 + cw * (0.4 + Math.random() * 0.2), cy0 + ch * (0.4 + Math.random() * 0.2)); } }
        for (let i = neut.length - 1; i >= 0; i--) {
          const n = neut[i]; n.age += dt;
          const thermal = !F.fast && n.age > MODS[S.mod][4] && n.fate !== 'leak' && n.fate !== 'res';
          if (thermal && n.fast) { n.fast = false; }
          const sp = n.fast ? 230 : 70;
          if (!n.fast && Math.random() < dt / 0.15 && !n.tgt) { const a = Math.random() * 6.283; n.vx = Math.cos(a); n.vy = Math.sin(a); }
          if (n.fate !== 'leak' && n.age > n.tAct && !n.tgt) {
            if (n.fate === 'fis' || (n.fate === 'cap' && Math.random() < 0.15)) n.tgt = nearest(n.x, n.y, 5);
            else if (n.fate === 'cap' || n.fate === 'res') n.tgt = nearest(n.x, n.y, 8);
            else if (n.fate === 'rod') { let bx = null, bd = 1e9; const L = rodLen(); for (const rx of geo.rodX) { const ty = clamp(n.y, cy0, cy0 + L); const d = Math.hypot(rx - n.x, ty - n.y); if (d < bd && L > 2) { bd = d; bx = { x: rx, y: ty, rod: 1 }; } } n.tgt = bx; }
            else if (n.fate === 'mod') { neut.splice(i, 1); died.push(S.t); continue; }
            if (!n.tgt) { neut.splice(i, 1); died.push(S.t); continue; }
          }
          if (n.tgt) { const dx = n.tgt.x - n.x, dy = n.tgt.y - n.y, d = Math.hypot(dx, dy); n.vx = dx / (d || 1); n.vy = dy / (d || 1);
            if (d < 6 || (n.tgt.ev && !n.tgt.rod)) {
              neut.splice(i, 1); died.push(S.t);
              if (!n.tgt.rod && !n.tgt.ev) { if (n.fate === 'fis') fission(n.tgt); else { n.tgt.ev = 'cap'; n.tgt.t = 1.2; } }
              else if (n.tgt.rod) frag.push({ x: n.tgt.x, y: n.tgt.y, vx: 0, vy: 0, s: '', t: 0.5, rod: 1 });
              continue;
            }
          }
          n.x += n.vx * sp * dt; n.y += n.vy * sp * dt;
          if (n.fate === 'leak') { if (n.x < cx0 - 10 || n.x > cx0 + cw + 10 || n.y < cy0 - 10 || n.y > cy0 + ch + 10) { neut.splice(i, 1); died.push(S.t); } }
          else { if (n.x < cx0 + 4 || n.x > cx0 + cw - 4) { n.vx *= -1; n.x = clamp(n.x, cx0 + 4, cx0 + cw - 4); } if (n.y < cy0 + 4 || n.y > cy0 + ch - 4) { n.vy *= -1; n.y = clamp(n.y, cy0 + 4, cy0 + ch - 4); } }
        }
        for (const c of cells) if (c.ev) { c.t -= dt; if (c.t <= 0) c.ev = ''; }
        for (let i = frag.length - 1; i >= 0; i--) { const f = frag[i]; f.t -= dt * 0.8; f.x += f.vx * dt; f.y += f.vy * dt; if (f.t <= 0) frag.splice(i, 1); }
        // population control (Russian roulette / splitting)
        if (neut.length > 220) { for (let i = neut.length - 1; i >= 0; i--) if (Math.random() < 0.5) neut.splice(i, 1); S.W *= 2; }
        else if (neut.length < 40 && S.W > 1) { const L = neut.length; for (let i = 0; i < L; i++) { const n = neut[i]; neut.push(Object.assign({}, n, { x: n.x + 3, vx: -n.vy, vy: n.vx })); } S.W /= 2; }
        while (born.length && born[0] < S.t - 6) born.shift(); while (died.length && died[0] < S.t - 6) died.shift();
        if (died.length > 5) kmeas += ((born.length) / died.length - kmeas) * Math.min(1, dt);
        P = neut.length * S.W / 40; Psm += (P - Psm) * Math.min(1, dt * 1.5);
        if (S.auto) { const err = Math.log(Math.max(0.02, Psm)); const nr = clamp(S.rods + (0.05 * err + 0.25 * (F.k - 1)) * dt, 0, 1); sR.set(+nr.toFixed(3)); }
        if (Psm > 60) S.state = F.fast ? 'boom' : 'melt';
        hist.push([S.t, Math.log10(Math.max(0.01, Psm))]); while (hist.length && hist[0][0] < S.t - 60) hist.shift();
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h); layout(w, h);
        const F = factors(S.e / 100, S.rods, S.mod), [cx0, cy0, cw, ch] = geo.core, wide = geo.wide;
        if (wide) H.text(g, `قلب المفاعل — ${MODS[S.mod][0]} — تخصيب ${S.e.toFixed(1)}%`, w * 0.36, 24, { s: 15, c: '#e8ecff' });
        // vessel
        H.rr(g, cx0 - 6, cy0 - 6, cw + 12, ch + 12, 14); g.fillStyle = MODS[S.mod][5]; g.fill(); g.strokeStyle = '#64748b'; g.lineWidth = 3; g.stroke();
        if (S.state !== 'run') { g.save(); H.rr(g, cx0 - 6, cy0 - 6, cw + 12, ch + 12, 14); g.fillStyle = `rgba(239,68,68,${0.25 + 0.15 * Math.sin(S.t * 8)})`; g.fill(); g.restore(); }
        // fuel
        const rr = Math.max(4, geo.sp * 0.27); let labels = 0;
        for (const c of cells) {
          if (c.ev === 'fis') { g.beginPath(); g.arc(c.x, c.y, rr + (1.4 - c.t) * 14, 0, 7); g.strokeStyle = `rgba(250,204,21,${c.t / 1.4})`; g.lineWidth = 2; g.stroke(); if (c.t > 1.0 && labels++ < 5) H.text(g, '200 MeV', c.x, c.y - rr - 10, { s: 11, c: '#facc15', dir: 'ltr' }); continue; }
          const col = c.ev === 'cap' ? '#a855f7' : c.k === 5 ? '#22c55e' : '#57534e';
          g.beginPath(); g.arc(c.x, c.y, rr, 0, 7); g.fillStyle = col; g.fill();
          if (geo.sp > 26) H.text(g, c.ev === 'cap' ? (c.k === 5 ? '236' : '239') : c.k === 5 ? '235' : '238', c.x, c.y, { s: 9.5, c: c.k === 5 ? '#052e16' : '#d6d3d1', dir: 'ltr' });
        }
        // fragments
        for (const f of frag) { if (f.rod) { g.beginPath(); g.arc(f.x, f.y, 4 + (0.5 - f.t) * 16, 0, 7); g.strokeStyle = `rgba(148,163,184,${f.t * 2})`; g.stroke(); continue; } g.globalAlpha = Math.max(0, f.t); g.beginPath(); g.arc(f.x, f.y, f.s === 'Ba' ? 6 : 5, 0, 7); g.fillStyle = f.s === 'Ba' ? '#fb923c' : '#f472b6'; g.fill(); if (frag.length < 16) H.text(g, f.s, f.x, f.y - 11, { s: 11, c: '#fde68a', dir: 'ltr' }); g.globalAlpha = 1; }
        // rods
        const L = rodLen(); for (const rx of geo.rodX) { g.fillStyle = '#111827'; g.fillRect(rx - 5, cy0 - 26, 10, 26 + L); g.strokeStyle = '#94a3b8'; g.lineWidth = 1; g.strokeRect(rx - 5, cy0 - 26, 10, 26 + L); }
        H.text(g, 'قضبان السيطرة', geo.rodX[0] + 8, cy0 - 30, { s: 11, a: 'left', c: '#cbd5ff' });
        // neutrons
        for (const n of neut) { g.beginPath(); g.arc(n.x, n.y, n.fast ? 3.2 : 2.6, 0, 7); g.fillStyle = n.fast ? '#f87171' : '#60a5fa'; g.fill(); }
        // legend
        const ly = cy0 + ch + 18; const lg = [['#22c55e', 'U-235'], ['#57534e', 'U-238'], ['#f87171', 'نيوترون سريع'], ['#60a5fa', 'نيوترون حراري']]; let lx = cx0 + cw;
        if (ly < h - geo.bot - 2) lg.forEach(([c, t]) => { g.beginPath(); g.arc(lx - 6, ly, 5, 0, 7); g.fillStyle = c; g.fill(); H.text(g, t, lx - 15, ly, { s: 11, a: 'right' }); lx -= tw(g, t, 11) + 34; });
        // side: turbine / generator (wide) or bar (narrow)
        const pw = Math.min(1.5, Psm);
        if (wide) {
          const sx = cx0 + cw + 30, sw = w - sx - 14, sy = cy0 + 50;
          panelBox(g, sx, sy, sw, ch - 50, 'توليد الكهرباء');
          const tcx = sx + sw / 2, tcy = sy + (ch - 50) * 0.38, tr = Math.min(sw * 0.22, 40);
          line(g, [[cx0 + cw + 6, cy0 + ch * 0.4], [tcx - tr - 6, tcy]], `rgba(248,250,252,${0.2 + 0.5 * Math.min(1, pw)})`, 3); H.text(g, 'بخار', (cx0 + cw + tcx) / 2, tcy - 16 + (cy0 + ch * 0.4 - tcy) / 2, { s: 11, c: '#cbd5ff' });
          g.save(); g.translate(tcx, tcy); g.rotate(S.t * 6 * Math.min(1.5, Psm)); g.strokeStyle = '#cbd5e1'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(tr, 0); g.stroke(); } g.restore();
          H.text(g, 'توربين', tcx, tcy + tr + 14, { s: 11, c: '#cbd5ff' });
          const by = tcy + tr + 56, br = Math.min(22, sw * 0.12), lb = clamp(Psm, 0, 1.5) / 1.5;
          g.beginPath(); g.arc(tcx, by, br, 0, 7); g.fillStyle = `rgba(253,224,71,${0.1 + 0.9 * lb})`; g.shadowColor = '#fde047'; g.shadowBlur = 40 * lb; g.fill(); g.shadowBlur = 0;
          H.text(g, `القدرة ${(Psm * 100).toFixed(0)} %`, tcx, by + br + 16, { s: 13, c: Psm > 1.3 ? '#f87171' : '#4ade80', dir: 'rtl' });
          // k gauge
          const ky = by + br + 50; if (ky < sy + ch - 70) { H.text(g, 'k = ' + F.k.toFixed(3), tcx, ky, { s: 18, c: Math.abs(F.k - 1) < 0.01 ? '#4ade80' : F.k > 1 ? '#f87171' : '#60a5fa', dir: 'ltr', w: 800 }); H.text(g, Math.abs(F.k - 1) < 0.01 ? 'حرج: مسيطر عليه' : F.k > 1 ? 'فوق الحرج: ينمو' : 'دون الحرج: يخمد', tcx, ky + 22, { s: 12, c: '#cbd5ff' }); }
        } else {
          const by = cy0 + ch + 34; if (by < h - geo.bot - 4) { H.text(g, `k = ${F.k.toFixed(3)}   القدرة ${(Psm * 100).toFixed(0)}%`, w / 2, by, { s: 13, c: F.k > 1.01 ? '#f87171' : F.k < 0.99 ? '#60a5fa' : '#4ade80', dir: 'rtl' }); }
        }
        if (S.state !== 'run') H.text(g, S.state === 'boom' ? '💥 انفجار: تفاعل متسلسل غير مسيطر عليه' : '⚠ انصهار القلب: تفاعل غير مسيطر عليه', cx0 + cw / 2, cy0 + ch / 2, { s: wide ? 22 : 15, c: '#fff', w: 800 });
        // meters
        M.k.textContent = F.k.toFixed(3); M.km.textContent = kmeas.toFixed(2); M.n.textContent = (neut.length * S.W).toFixed(0); M.P.textContent = (Psm * 100).toFixed(0);
        M.eta.textContent = F.fast ? (2.5 * F.phi).toFixed(2) : F.eta.toFixed(2); M.f.textContent = F.f.toFixed(3); M.p.textContent = F.p.toFixed(3); M.E.textContent = sci(S.energy, 2);
        M.k.style.color = Math.abs(F.k - 1) < 0.01 ? '#4ade80' : F.k > 1 ? '#f87171' : '#60a5fa';
        let c;
        if (S.state === 'boom') c = '<b>تفاعل متسلسل غير مسيطر عليه</b>: يورانيوم عالي التخصيب بلا مهدئ ولا امتصاص كافٍ، كل انشطار يولد أكثر من نيوترون يسبب انشطاراً جديداً فيتضاعف العدد بسرعة هائلة ← انفجار مدمر (فكرة القنبلة الانشطارية). اضغط «أعد تشغيل القلب».';
        else if (S.state === 'melt') c = '<b>لم يُسيطر على التفاعل المتسلسل</b>: القدرة تضاعفت بلا حد فارتفعت الحرارة وانصهر القلب. لهذا وُجدت قضبان السيطرة والتحكم الآلي. اضغط «أعد تشغيل القلب».';
        else if (S.e === 0) c = 'لا يوجد U-235 في الوقود: النيوترونات الحرارية لا تشطر U-238، فلا يحدث تفاعل متسلسل.';
        else if (F.k > 1.01) c = `<b dir="ltr">k = ${F.k.toFixed(2)} &gt; 1</b>: كل جيل من النيوترونات أكبر من سابقه، فعدد الانشطارات والقدرة <b>تنمو أسياً</b>. ${S.mod === 'none' ? 'بلا مهدئ لا يستمر التفاعل إلا مع تخصيب عالٍ جداً.' : 'أدخل قضبان السيطرة لامتصاص النيوترونات الفائضة.'}`;
        else if (F.k < 0.99) c = `<b dir="ltr">k = ${F.k.toFixed(2)} &lt; 1</b>: النيوترونات الضائعة (تسرب، امتصاص في القضبان أو المهدئ أو U-238) أكثر من اللازم، فالتفاعل <b>يخمد</b>${S.src ? ' ويبقى فقط ما يولده المصدر' : ''}. ${S.mod === 'water' && S.e < 1 ? 'اليورانيوم الطبيعي (0.7%) لا يكفي مع الماء الخفيف: يلزم التخصيب.' : 'اسحب القضبان قليلاً.'}`;
        else c = `<b>حالة حرجة</b> (<span dir="ltr">k ≈ 1</span>): كل انشطار يسبب في المتوسط انشطاراً واحداً جديداً، فالتفاعل المتسلسل <b>مسيطر عليه</b> والقدرة ثابتة؛ هذا ما يحدث في المفاعل النووي لتوليد الكهرباء.`;
        capFit(api, c, w);
        const Pp = H.plot(G, { x0: Math.max(0, S.t - 60), x1: Math.max(60, S.t), y0: -2, y1: 2, xl: 't (s)', yl: 'log₁₀ القدرة النسبية', xt: [] });
        line(Pp.g, [[Pp.X(Math.max(0, S.t - 60)), Pp.Y(0)], [Pp.X(Math.max(60, S.t)), Pp.Y(0)]], 'rgba(74,222,128,.5)', 1, [4, 4]);
        H.text(Pp.g, '100%', Pp.X(Math.max(0, S.t - 60)) + 20, Pp.Y(0) - 8, { s: 10, c: '#4ade80', dir: 'ltr' });
        Pp.g.strokeStyle = '#facc15'; Pp.g.lineWidth = 2; Pp.g.beginPath(); hist.forEach(([t, v], i) => { const y = Pp.Y(clamp(v, -2, 2)); i ? Pp.g.lineTo(Pp.X(t), y) : Pp.g.moveTo(Pp.X(t), y); }); Pp.g.stroke();
      },
    };
  }

  // =====================================================================  FUSION
  function bhDT(TkeV) { // Bosch–Hale D–T reactivity, cm³/s
    const T = clamp(TkeV, 0.2, 100), BG = 34.3827, mr = 1124656, C1 = 1.17302e-9, C2b = 1.51361e-2, C3 = 7.51886e-2, C4 = 4.60643e-3, C5 = 1.35e-2, C6 = -1.0675e-4, C7 = 1.366e-5;
    const th = T / (1 - T * (C2b + T * (C4 + T * C6)) / (1 + T * (C3 + T * (C5 + T * C7)))), xi = Math.cbrt(BG * BG / (4 * th));
    return C1 * th * Math.sqrt(xi / (mr * T * T * T)) * Math.exp(-3 * xi);
  }
  function mFusion(api, ui, pre) {
    const S = { T: clamp(+def(pre.T, 100), 3, 1000), fuel: def(pre.fuel, 'DT'), t: 0, nF: 0, E: 0 };
    if (S.fuel !== 'pp') S.fuel = 'DT';
    const kT = () => S.T * 1e6 * 8.617e-8; // keV
    const EG = () => S.fuel === 'DT' ? 1183 : 493; // Gamow energy keV
    const RB = () => S.fuel === 'DT' ? R0 * (Math.cbrt(2) + Math.cbrt(3)) : 2 * R0 * 1; // fm
    const UB = () => 1440 / RB(); // keV
    let parts = null, prods = [], flashes = [], box = null, fusT = [];
    const sT = ui.slider('درجة حرارة البلازما T', 3, 1000, 1, S.T, v => v + ' MK (×10⁶ K)', v => { const old = S.T; S.T = v; rescale(old); });
    ui.select('الوقود', [['DT', 'ديوتيريوم + تريتيوم (مفاعل التوكاماك)'], ['pp', 'بروتون + بروتون (قلب الشمس)']], S.fuel, k => { S.fuel = k; if (parts) init(); });
    const r = ui.row();
    ui.button(r, '☀ قلب الشمس 15 MK', '', () => sT.set(15));
    ui.button(r, '🔥 بلازما 10⁸ K', 'gold', () => sT.set(100));
    const M = ui.meters([['kT', 'متوسط الطاقة الحرارية kT (keV)'], ['UB', 'ارتفاع حاجز كولوم (keV)'], ['ratio', 'الحاجز ÷ kT'], ['E0', 'طاقة قمة جامو E₀ (keV)'], ['Pt', 'احتمال النفاذ النفقي عند E₀'], ['sv', '‹σv› (m³/s)'], ['pd', 'قدرة الاندماج (MW/m³) لـ n = 10²⁰ m⁻³', 1], ['nF', 'عدد الاندماجات'], ['E', 'الطاقة المتحررة (MeV)']]);
    cairo([M.Pt, M.sv, M.pd]);
    const G = ui.graph();
    ui.note('<span dir="ltr">²₁H + ³₁H → ⁴₂He + ¹₀n + 17.6 MeV</span><br>Δm = (2.014102 + 3.016049) − (4.002603 + 1.008665) = 0.018883 u ⇒ Q = 0.018883 × 931 ≈ <b>17.6 MeV</b> (⁴He 3.5 MeV والنيوترون 14.1 MeV).<br>النوى موجبة فتتنافر بقوة كولوم؛ لتقترب إلى مدى القوة النووية تلزم حرارة نحو <b>10⁸ K</b> فتصبح المادة <b>بلازما</b>، ولا توجد مادة تتحملها فتُحصر <b>مغناطيسياً</b> (التوكاماك). <i>للعرض: احتمال الاندماج لكل تصادم مكبَّر بعامل ثابت.</i>');
    const MASS = { D: 2, T: 3, p: 1 };
    const sig = m => 55 * Math.pow(S.T / 50, 0.3) / Math.sqrt(m / 2); // visual thermal speed (px/s) per component
    const theta = () => 2 * Math.pow(sig(2), 2); // visual temperature (m σ²)
    function gauss() { return Math.sqrt(-2 * Math.log(Math.random() + 1e-12)) * Math.cos(6.283 * Math.random()); }
    function mk(k) { const s = sig(MASS[k]); return { k, x: box[0] + 14 + Math.random() * (box[2] - 28), y: box[1] + 14 + Math.random() * (box[3] - 28), vx: s * gauss(), vy: s * gauss() }; }
    function init() { if (!box) return; parts = []; const kinds = S.fuel === 'DT' ? ['D', 'T'] : ['p', 'p']; const n = box[2] * box[3] > 90000 ? 36 : 24; for (let i = 0; i < n; i++) parts.push(mk(kinds[i % 2])); prods = []; }
    function rescale(old) { if (!parts) return; const f = Math.pow(S.T / old, 0.3); parts.forEach(p => { p.vx *= f; p.vy *= f; }); }
    const RAD = 8;
    function tryFuse(a, b) {
      if (S.fuel === 'DT' && a.k === b.k) return false;
      const mu = MASS[a.k] * MASS[b.k] / (MASS[a.k] + MASS[b.k]), vr2 = (a.vx - b.vx) ** 2 + (a.vy - b.vy) ** 2, Ev = 0.5 * mu * vr2;
      const E = Ev * kT() / theta(); // keV, real
      const K = S.fuel === 'DT' ? 3000 : 1e5; // fixed display amplification (pp: the weak-interaction slowness ~10⁻²⁵ is omitted)
      const P = K * Math.exp(-Math.sqrt(EG() / Math.max(1e-3, E)));
      return Math.random() < P;
    }
    return {
      step(dt) {
        if (!box) return; if (!parts) init(); S.t += dt;
        const [bx, by, bw, bh] = box;
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < bx + RAD) { p.x = bx + RAD; p.vx = Math.abs(p.vx); } if (p.x > bx + bw - RAD) { p.x = bx + bw - RAD; p.vx = -Math.abs(p.vx); } if (p.y < by + RAD) { p.y = by + RAD; p.vy = Math.abs(p.vy); } if (p.y > by + bh - RAD) { p.y = by + bh - RAD; p.vy = -Math.abs(p.vy); } }
        const dead = new Set();
        for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i], b = parts[j]; if (dead.has(a) || dead.has(b)) continue; const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
          if (d2 < 4 * RAD * RAD) {
            const d = Math.sqrt(d2) || 1, nx = dx / d, ny = dy / d, vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (vn >= 0) continue;
            if (tryFuse(a, b)) {
              dead.add(a); dead.add(b); S.nF++; fusT.push(S.t); const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, an = Math.random() * 6.283;
              if (S.fuel === 'DT') { S.E += 17.6; prods.push({ k: 'He', x, y, vx: Math.cos(an) * 110, vy: Math.sin(an) * 110, t: 3 }, { k: 'n', x, y, vx: -Math.cos(an) * 440, vy: -Math.sin(an) * 440, t: 3 }); }
              else { S.E += 1.44; prods.push({ k: 'd', x, y, vx: Math.cos(an) * 60, vy: Math.sin(an) * 60, t: 3 }, { k: 'e', x, y, vx: -Math.cos(an) * 300, vy: -Math.sin(an) * 300, t: 1.5 }, { k: 'nu', x, y, vx: Math.sin(an) * 420, vy: -Math.cos(an) * 420, t: 2 }); }
              flashes.push({ x, y, t: 1 });
            } else { const m1 = MASS[a.k], m2 = MASS[b.k], J = 2 * vn / (m1 + m2); a.vx += J * m2 * nx; a.vy += J * m2 * ny; b.vx -= J * m1 * nx; b.vy -= J * m1 * ny; const ov = 2 * RAD - d; a.x -= nx * ov / 2; a.y -= ny * ov / 2; b.x += nx * ov / 2; b.y += ny * ov / 2; }
          }
        }
        if (dead.size) { parts = parts.filter(p => !dead.has(p)); }
        // fuel injection keeps density constant
        const want = box[2] * box[3] > 90000 ? 36 : 24; if (parts.length < want && Math.random() < dt * 8) { const kinds = S.fuel === 'DT' ? ['D', 'T'] : ['p', 'p']; const nD = parts.filter(p => p.k === 'D').length, nT = parts.length - nD; parts.push(mk(S.fuel === 'DT' ? (nD <= nT ? 'D' : 'T') : kinds[0])); }
        for (let i = prods.length - 1; i >= 0; i--) { const p = prods[i]; p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.k === 'He' || p.k === 'd') { if (p.x < bx + 6 || p.x > bx + bw - 6) p.vx *= -1; if (p.y < by + 6 || p.y > by + bh - 6) p.vy *= -1; p.vx *= 1 - dt * 0.6; p.vy *= 1 - dt * 0.6; } if (p.t <= 0) prods.splice(i, 1); }
        for (const f of flashes) f.t -= dt * 1.5; flashes = flashes.filter(f => f.t > 0);
        while (fusT.length && fusT[0] < S.t - 10) fusT.shift();
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const bot = botPad(w), wide = w >= 640;
        let pb, cb;
        if (wide) { pb = [16, 60, w * 0.55, h - bot - 76]; cb = [w * 0.55 + 36, 60, w * 0.45 - 50, h - bot - 76]; }
        else { pb = [10, 80, w - 20, (h - bot - 80) * 0.5]; cb = [8, pb[1] + pb[3] + 12, w - 16, (h - bot) - pb[1] - pb[3] - 22]; }
        const nb = [pb[0] + 8, pb[1] + 8, pb[2] - 16, pb[3] - 16]; if (!box || box.join() !== nb.join()) { box = nb; init(); }
        const items = S.fuel === 'DT' ? [{ Z: 1, A: 2, s: 'H' }, '+', { Z: 1, A: 3, s: 'H' }, '→', { Z: 2, A: 4, s: 'He', c: '#facc15' }, '+', { Z: 0, A: 1, s: 'n', c: '#94a3b8' }, '+ 17.6 MeV']
          : [{ Z: 1, A: 1, s: 'H' }, '+', { Z: 1, A: 1, s: 'H' }, '→', { Z: 1, A: 2, s: 'H', c: '#facc15' }, '+', { Z: 1, A: 0, s: 'e', c: '#f472b6' }, '+ ν'];
        eqFit(g, wide ? w * 0.38 : w / 2, wide ? 28 : 60, items, wide ? 24 : 19, wide ? w * 0.66 : w - 16);
        // plasma vessel: glow ~ T
        const hot = clamp(Math.log10(S.T) / 3, 0, 1);
        H.rr(g, pb[0], pb[1], pb[2], pb[3], 18); const gr = g.createRadialGradient(pb[0] + pb[2] / 2, pb[1] + pb[3] / 2, 10, pb[0] + pb[2] / 2, pb[1] + pb[3] / 2, Math.max(pb[2], pb[3]) * 0.6);
        gr.addColorStop(0, `rgba(${200 + 55 * hot},${80 + 60 * hot},${180 - 60 * hot},${0.15 + 0.25 * hot})`); gr.addColorStop(1, 'rgba(15,20,50,.4)'); g.fillStyle = gr; g.fill();
        g.strokeStyle = '#6366f1'; g.lineWidth = 4; g.stroke();
        for (let i = 0; i < 6; i++) { const x = pb[0] + pb[2] * (i + 0.5) / 6; g.strokeStyle = 'rgba(165,180,252,.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, pb[1] - 6); g.lineTo(x, pb[1] + 4); g.moveTo(x, pb[1] + pb[3] - 4); g.lineTo(x, pb[1] + pb[3] + 6); g.stroke(); }
        H.text(g, S.fuel === 'DT' ? 'بلازما محصورة مغناطيسياً (توكاماك)' : 'قلب الشمس: بلازما محصورة بالجاذبية', pb[0] + pb[2] - 12, pb[1] + pb[3] + 16, { s: 11, a: 'right', c: '#a5b4fc' });
        if (parts) for (const p of parts) {
          if (p.k === 'p') { ball(g, p.x, p.y, 6, 'p'); continue; }
          if (p.k === 'D') { ball(g, p.x - 3, p.y, 5, 'p'); ball(g, p.x + 3, p.y, 5, 'n'); }
          else { ball(g, p.x - 3, p.y - 2, 4.6, 'p'); ball(g, p.x + 3, p.y - 2, 4.6, 'n'); ball(g, p.x, p.y + 3.5, 4.6, 'n'); }
        }
        for (const p of prods) {
          g.globalAlpha = clamp(p.t, 0, 1);
          if (p.k === 'He') { ball(g, p.x - 3, p.y - 3, 4.5, 'p'); ball(g, p.x + 3, p.y + 3, 4.5, 'p'); ball(g, p.x + 3, p.y - 3, 4.5, 'n'); ball(g, p.x - 3, p.y + 3, 4.5, 'n'); H.text(g, '⁴He 3.5 MeV', p.x, p.y - 13, { s: 11, c: '#facc15', dir: 'ltr' }); }
          else if (p.k === 'n') { ball(g, p.x, p.y, 5, 'n'); H.text(g, 'n 14.1 MeV', p.x, p.y - 12, { s: 11, c: '#e2e8f0', dir: 'ltr' }); }
          else if (p.k === 'd') { ball(g, p.x - 3, p.y, 5, 'p'); ball(g, p.x + 3, p.y, 5, 'n'); H.text(g, '²H', p.x, p.y - 12, { s: 11, c: '#facc15', dir: 'ltr' }); }
          else if (p.k === 'e') { g.beginPath(); g.arc(p.x, p.y, 3, 0, 7); g.fillStyle = '#f472b6'; g.fill(); H.text(g, 'e⁺', p.x, p.y - 10, { s: 11, c: '#f472b6', dir: 'ltr' }); }
          else H.text(g, 'ν', p.x, p.y, { s: 12, c: '#94a3b8', dir: 'ltr' });
          g.globalAlpha = 1;
        }
        for (const f of flashes) { g.beginPath(); g.arc(f.x, f.y, 6 + (1 - f.t) * 40, 0, 7); g.strokeStyle = `rgba(250,250,210,${f.t})`; g.lineWidth = 3; g.stroke(); }
        // ---- Coulomb barrier diagram (log-log)
        panelBox(g, cb[0], cb[1], cb[2], cb[3], 'حاجز كولوم والنفاذ النفقي');
        const qx = cb[0] + 44, qy = cb[1] + 30, qw = cb[2] - 58, qh = cb[3] - 62;
        const lr0 = 0, lr1 = 3, le0 = -1, le1 = 3.2; // log10 r(fm) 1..1000, log10 E(keV) 0.1..1600
        const X = r => qx + (Math.log10(r) - lr0) / (lr1 - lr0) * qw, Y = e => qy + qh - (Math.log10(e) - le0) / (le1 - le0) * qh;
        g.strokeStyle = '#8b97c9'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(qx, qy); g.lineTo(qx, qy + qh); g.lineTo(qx + qw, qy + qh); g.stroke();
        [1, 10, 100, 1000].forEach(v => H.text(g, String(v), X(v), qy + qh + 10, { s: 10, c: '#7f8bbd', dir: 'ltr' }));
        [0.1, 1, 10, 100, 1000].forEach(v => H.text(g, String(v), qx - 5, Y(v), { s: 10, a: 'right', c: '#7f8bbd', dir: 'ltr' }));
        H.text(g, 'r (fm)', qx + qw, qy + qh + 24, { s: 11, a: 'right', c: '#aab6e8', dir: 'ltr' }); H.text(g, 'E (keV)', qx + 2, qy - 10, { s: 11, a: 'left', c: '#aab6e8', dir: 'ltr' });
        const Rb = RB(), Ub = UB();
        // nuclear well
        g.fillStyle = 'rgba(34,197,94,.18)'; g.fillRect(qx, qy, X(Rb) - qx, qh); H.text(g, 'قوة', (qx + X(Rb)) / 2, qy + qh * 0.78, { s: 11, c: '#86efac' }); H.text(g, 'نووية', (qx + X(Rb)) / 2, qy + qh * 0.78 + 14, { s: 11, c: '#86efac' });
        const curve = []; for (let lr = Math.log10(Rb); lr <= 3; lr += 0.02) { const rr2 = Math.pow(10, lr); curve.push([X(rr2), Y(1440 / rr2)]); }
        line(g, [[X(Rb), qy + qh]].concat(curve), '#f87171', 2.5);
        H.text(g, `U = kq₁q₂/r ، القمة ≈ ${Ub.toFixed(0)} keV`, X(Rb) + 8, Y(Ub) - 2, { s: 11, a: 'left', c: '#fca5a5', dir: 'rtl' });
        const e1 = kT(), E0 = Math.cbrt(EG() * e1 * e1 / 4);
        [[e1, 'kT', '#7fb2ff'], [E0, 'E₀', '#facc15']].forEach(([e, lab, col]) => {
          if (e <= 0.1) return; const rc = 1440 / e; const xr = X(Math.min(1000, rc));
          line(g, [[qx, Y(e)], [xr, Y(e)]], col, 1.5, lab === 'kT' ? [5, 4] : null);
          H.text(g, `${lab} = ${e.toFixed(e < 10 ? 2 : 1)} keV`, Math.min(qx + qw - 60, xr + 6), Y(e) - 8, { s: 11, a: 'left', c: col, dir: 'ltr' });
          if (lab === 'E₀' && rc > Rb) { g.save(); g.setLineDash([2, 3]); H.arrow(g, xr, Y(e) + 8, X(Rb) + 2, Y(e) + 8, col, 1.5, 6); g.restore(); H.text(g, 'نفق كمومي', (xr + X(Rb)) / 2, Y(e) + 20, { s: 11, c: col }); }
        });
        // meters
        const sv = S.fuel === 'DT' ? bhDT(e1) * 1e-6 : NaN, Pt = Math.exp(-Math.sqrt(EG() / E0));
        M.kT.textContent = e1.toFixed(2); M.UB.textContent = Ub.toFixed(0); M.ratio.textContent = (Ub / e1).toFixed(0) + '×'; M.E0.textContent = E0.toFixed(1); M.Pt.textContent = sci(Pt, 1);
        M.sv.textContent = S.fuel === 'DT' ? sci(sv, 2) : '≈10⁻⁴⁹'; M.pd.textContent = S.fuel === 'DT' ? fmtN(0.25e40 * sv * 17.6 * 1.6e-13 / 1e6) : '≈ 2.8×10⁻⁴ (قلب الشمس)';
        M.nF.textContent = String(S.nF); M.E.textContent = S.E.toFixed(1);
        const rate = fusT.length / Math.min(10, Math.max(1, S.t));
        let c;
        if (S.fuel === 'pp') c = S.T < 8 ? `عند ${S.T} MK الطاقة الحرارية kT = ${e1.toFixed(2)} keV صغيرة جداً أمام الحاجز (${Ub.toFixed(0)} keV) فلا يحدث اندماج تقريباً.` : `في <b>قلب الشمس</b> (≈ 15 مليون K) تندمج البروتونات بالنفاذ النفقي عبر حاجز كولوم: <span dir="ltr">4 ¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV</span>. التفاعل بطيء جداً لكل بروتون، لكن عدد البروتونات هائل والجاذبية تحصر البلازما، فتشع الشمس طاقتها منذ مليارات السنين. <i>(في العرض أُهمل بطء التفاعل الضعيف وكُبّر الاحتمال.)</i>`;
        else if (S.T < 30) c = `kT = ${e1.toFixed(2)} keV أصغر من حاجز كولوم بنحو <b>${(Ub / e1).toFixed(0)} مرة</b>: النوى الموجبة تتنافر وترتد قبل أن تقترب إلى مدى القوة النووية، فالاندماج نادر جداً. ارفع درجة الحرارة.`;
        else if (S.T < 80) c = `الحرارة ${S.T} مليون K: بدأت النوى الأسرع (ذيل توزيع ماكسويل) تنفذ نفقياً عبر الحاجز عند طاقة قمة جامو E₀ ≈ ${E0.toFixed(0)} keV، وبدأت اندماجات قليلة.`;
        else c = `عند نحو <b>10⁸ K</b> وأكثر تصبح المادة <b>بلازما</b> وتتغلب النوى على تنافر كولوم: ${rate > 0 ? 'اندماجات متكررة' : 'اندماجات'} تحرر كل منها <b>17.6 MeV</b> (النيوترون 14.1 MeV يخرج من الحصر المغناطيسي لأنه متعادل، والهيليوم 3.5 MeV يبقى ويسخن البلازما). العائق: لا مادة تتحمل هذه الحرارة.`;
        capFit(api, c, w);
        if (S.fuel === 'DT') {
          const Pp = H.plot(G, { x0: 0.5, x1: 3, y0: -30, y1: -20, xl: 'T (MK)', yl: 'log₁₀ ‹σv› (m³/s)', xt: [] });
          [[10, '10'], [100, '100'], [1000, '1000']].forEach(([v, t]) => H.text(Pp.g, t, Pp.X(Math.log10(v)), Pp.Y(-30) + 9, { s: 10, c: '#7f8bbd', dir: 'ltr' }));
          Pp.g.strokeStyle = '#f472b6'; Pp.g.lineWidth = 2.5; Pp.g.beginPath(); for (let l = 0.5; l <= 3; l += 0.02) { const v = Math.log10(bhDT(Math.pow(10, l) * 0.08617) * 1e-6); const y = Pp.Y(clamp(v, -30, -20)); l === 0.5 ? Pp.g.moveTo(Pp.X(l), y) : Pp.g.lineTo(Pp.X(l), y); } Pp.g.stroke();
          Pp.g.fillStyle = '#fff'; Pp.g.beginPath(); Pp.g.arc(Pp.X(Math.log10(S.T)), Pp.Y(clamp(Math.log10(sv), -30, -20)), 5, 0, 7); Pp.g.fill();
        } else {
          const Pp = H.plot(G, { x0: 0.5, x1: 3, y0: -25, y1: 0, xl: 'T (MK)', yl: 'log₁₀ احتمال النفاذ عند E₀', xt: [] });
          [[10, '10'], [100, '100'], [1000, '1000']].forEach(([v, t]) => H.text(Pp.g, t, Pp.X(Math.log10(v)), Pp.Y(-25) + 9, { s: 10, c: '#7f8bbd', dir: 'ltr' }));
          Pp.g.strokeStyle = '#facc15'; Pp.g.lineWidth = 2.5; Pp.g.beginPath(); for (let l = 0.5; l <= 3; l += 0.02) { const k1 = Math.pow(10, l) * 0.08617, e0 = Math.cbrt(493 * k1 * k1 / 4), v = -Math.sqrt(493 / e0) / Math.LN10; const y = Pp.Y(clamp(v, -25, 0)); l === 0.5 ? Pp.g.moveTo(Pp.X(l), y) : Pp.g.lineTo(Pp.X(l), y); } Pp.g.stroke();
          Pp.g.fillStyle = '#fff'; Pp.g.beginPath(); Pp.g.arc(Pp.X(Math.log10(S.T)), Pp.Y(clamp(Math.log10(Pt), -25, 0)), 5, 0, 7); Pp.g.fill();
          line(Pp.g, [[Pp.X(Math.log10(15)), Pp.Y(-25)], [Pp.X(Math.log10(15)), Pp.Y(0)]], 'rgba(250,204,21,.4)', 1, [3, 3]); H.text(Pp.g, 'الشمس', Pp.X(Math.log10(15)) + 4, Pp.Y(-3), { s: 10, a: 'left', c: '#facc15' });
        }
      },
    };
  }
})();
// Charged particle in uniform E and/or B fields (ch2 §2-2) + force on a current-carrying wire.
// Real SI model: q, m of proton / electron / alpha; F = qE + q v×B integrated with the Boris pusher (exact |v| in pure B).
// The animation is the physical motion slowed down by a factor chosen at launch (shown on screen); the dashed path is the
// same model run ahead of time, so the prediction and the live particle always agree.
(function () {
  const H = PHYS.H, QE = 1.602e-19;
  const PART = { p: { m: 1.673e-27, z: 1, r: 7 }, e: { m: 9.109e-31, z: 1, r: 5.5 }, a: { m: 6.645e-27, z: 2, r: 9 } };
  const PNAME = { p: ['بروتون', 'بروتون مضاد (سالب)'], e: ['بوزترون (موجب)', 'إلكترون'], a: ['جسيم ألفا', 'ألفا سالبة (افتراضي)'] };
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const COL = { v: '#4ade80', FE: '#facc15', FB: '#f472b6', net: '#ffffff', pos: '#ef4444', neg: '#38bdf8' };
  function sci(x, d) {
    d = d || 3; if (!isFinite(x)) return '—'; if (Math.abs(x) < 1e-300) return '0';
    let a = Math.abs(x), ex = Math.floor(Math.log10(a));
    if (ex >= -2 && ex <= 3) return String(+x.toPrecision(d));
    let m = x / Math.pow(10, ex); if (Math.abs(+m.toFixed(d - 1)) >= 10) { m /= 10; ex++; }
    return m.toFixed(d - 1) + '×10' + String(ex).split('').map(c => SUP[c]).join('');
  }
  const fx = (x, d) => String(+x.toFixed(d == null ? 2 : d));
  function tunit(T) { if (T >= 1) return [1, 's']; if (T >= 1e-3) return [1e3, 'ms']; if (T >= 1e-6) return [1e6, 'µs']; return [1e9, 'ns']; }
  const tfmt = t => { const [k, u] = tunit(Math.max(Math.abs(t), 1e-15)); return fx(t * k, 3) + ' ' + u; };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // logarithmic slider built on ui.slider (0..1000)
  function logS(ui, label, lo, hi, val, fmt, on) {
    const K = 1000, L = Math.log(hi / lo);
    const toK = v => Math.round(clamp(Math.log(clamp(v, lo, hi) / lo) / L * K, 0, K)), fromK = k => +(lo * Math.exp(L * k / K)).toPrecision(3);
    const s = ui.slider(label, 0, K, 1, toK(val), k => fmt(fromK(k)), k => on(fromK(k)));
    const b = s.el.querySelector('b');
    return { el: s.el, set(x) { s.input.value = toK(x); b.textContent = fmt(x); on(x); } };
  }
  function arrowLbl(g, x, y, dx, dy, c, lbl, w) {
    const L = Math.hypot(dx, dy); if (L < 3) return;
    H.arrow(g, x, y, x + dx, y + dy, c, w || 2.6, 9);
    H.text(g, lbl, x + dx * (1 + 13 / L), y + dy * (1 + 13 / L), { s: 13, c, dir: 'ltr' });
  }
  function getCapH(api, h) { const c = api.view && api.view.querySelector('.ph-cap'); return c && c.style.display !== 'none' ? Math.min(h * 0.4, c.offsetHeight + 18) : 20; }

  // ------------------------------------------------------------------ particle modes E, B, EB
  function particleSim(api, ui, mode, pre) {
    const qPre = pre.q === '-' || pre.q === -1 ? '-' : (pre.q === '+' || pre.q === 1 ? '+' : null);
    const pk0 = pre.p === 'alpha' ? 'a' : PART[pre.p] ? pre.p : (qPre === '-' ? 'e' : 'p');
    const S = { pk: pk0, sg: qPre || (pk0 === 'e' ? '-' : '+'), v: 1e5, E: 500, B: 0.02, dir: 'perp', th: 60,
      into: !(pre.into === false || pre.into === 'false'), eflip: false, graph: mode === 'B' ? 'vt' : mode === 'EB' ? 'Fv' : (pre.dir === 'para' ? 'vt' : 'yx') };
    if (mode === 'E') S.dir = pre.dir === 'para' ? 'para' : 'perp';
    if (mode === 'B') S.dir = ['perp', 'para', 'angle'].includes(pre.dir) ? pre.dir : 'perp';
    if (pre.th != null && isFinite(+pre.th)) S.th = clamp(+pre.th, 0, 90);
    function defaults(k) {
      if (mode === 'E') return k === 'e' ? { v: 5e6, E: 500 } : { v: 1e5, E: 500 };
      if (mode === 'B') return k === 'e' ? { v: 2e6, B: 2e-4 } : { v: 2e5, B: 0.02 };
      return k === 'e' ? { v: 2e6, E: 200, B: 1e-4 } : { v: 2e5, E: 2000, B: 0.01 };
    }
    Object.assign(S, defaults(S.pk));
    if (pre.v != null && +pre.v > 0) S.v = +pre.v * 1e5;
    if (pre.E != null && +pre.E > 0) S.E = +pre.E * 1e3;
    if (pre.B != null && +pre.B > 0) S.B = +pre.B;

    const m = () => PART[S.pk].m, q = () => (S.sg === '+' ? 1 : -1) * PART[S.pk].z * QE, aq = () => PART[S.pk].z * QE;
    const thr = () => (mode === 'B' ? (S.dir === 'para' ? 0 : S.dir === 'angle' ? S.th : 90) : 90) * Math.PI / 180;
    const Tc = () => (mode === 'E' || S.B <= 0) ? Infinity : 2 * Math.PI * m() / (aq() * S.B);
    const rad = () => m() * S.v * Math.sin(thr()) / (aq() * S.B);
    const curveDir = () => (S.sg === '+' ? 1 : -1) * (S.into ? 1 : -1); // +1: bends toward +y (counter-clockwise)
    // geometry (metres)
    const G = {
      Ep: { L: 0.10, d: 0.06, box: [-0.045, 0.20, -0.07, 0.07], xend: 0.20 },
      Ea: { D: 0.10, hh: 0.045, hole: 0.004, box: [-0.045, 0.16, -0.06, 0.06] },
      Bp: { box: [0, 0.5, -0.18, 0.18] },
      B3: { X: 0.6, R: 0.15 },
      EB: { L: 0.12, d: 0.04, xs: 0.15, ap: 0.003, box: [-0.045, 0.19, -0.045, 0.045] },
    };
    const Z6 = [0, 0, 0, 0, 0, 0];
    function fields(x, y) {
      if (mode === 'E') {
        if (S.dir === 'perp') return (x >= 0 && x <= G.Ep.L && Math.abs(y) < G.Ep.d / 2) ? [0, (S.eflip ? 1 : -1) * S.E, 0, 0, 0, 0] : Z6;
        return (x >= 0 && x <= G.Ea.D) ? [(S.eflip ? -1 : 1) * S.E, 0, 0, 0, 0, 0] : Z6;
      }
      if (mode === 'B') return S.dir === 'perp' ? [0, 0, 0, 0, 0, (S.into ? -1 : 1) * S.B] : [0, 0, 0, S.B, 0, 0];
      return (x >= 0 && x <= G.EB.L && Math.abs(y) < G.EB.d / 2) ? [0, (S.eflip ? 1 : -1) * S.E, 0, 0, 0, (S.into ? -1 : 1) * S.B] : Z6;
    }
    function init() {
      const v = S.v, P = { x: -0.04, y: 0, z: 0, vx: v, vy: 0, vz: 0, t: 0, done: false, end: '', tin: null, tout: null, yout: null, xturn: null, yslit: null };
      if (mode === 'B') {
        if (S.dir === 'perp') { const r = rad(); if (r < 0.16) { P.x = 0.25; P.y = -curveDir() * r; } else { P.x = 0.01; P.y = 0; } }
        else { const th = thr(), r = rad(); P.x = 0.02; P.vx = v * Math.cos(th); P.vy = v * Math.sin(th); if (r < 0.14) P.z = (S.sg === '+' ? 1 : -1) * r; }
      }
      return P;
    }
    function check(P, ox) {
      if (mode === 'E' && S.dir === 'perp') {
        const g = G.Ep;
        if (P.tin == null && P.x >= 0) P.tin = P.t;
        if (P.x >= 0 && P.x <= g.L && Math.abs(P.y) >= g.d / 2) { P.y = Math.sign(P.y) * g.d / 2; P.done = true; P.end = P.y > 0 ? 'top' : 'bot'; return; }
        if (P.tout == null && ox < g.L && P.x >= g.L) { P.tout = P.t; P.yout = P.y; }
        if (P.x > g.box[1] || Math.abs(P.y) > g.box[3]) { P.done = true; P.end = 'out'; }
      } else if (mode === 'E') {
        const g = G.Ea;
        if (P.tin == null && P.x >= 0) P.tin = P.t;
        if (P.xturn == null && P.vx <= 0) P.xturn = P.x;
        if (P.tout == null && ox < g.D && P.x >= g.D) P.tout = P.t;
        if (P.x > g.box[1]) { P.done = true; P.end = 'pass'; } else if (P.x < g.box[0]) { P.done = true; P.end = 'back'; }
      } else if (mode === 'B') {
        if (S.dir === 'perp') { const b = G.Bp.box; if (P.x < b[0] || P.x > b[1] || P.y < b[2] || P.y > b[3]) { P.done = true; P.end = 'out'; } }
        else if (P.x > G.B3.X || P.x < 0 || Math.abs(P.y) > G.B3.R || Math.abs(P.z) > G.B3.R) { P.done = true; P.end = 'out'; }
      } else {
        const g = G.EB;
        if (P.tin == null && P.x >= 0) P.tin = P.t;
        if (P.x >= 0 && P.x <= g.L && Math.abs(P.y) >= g.d / 2) { P.y = Math.sign(P.y) * g.d / 2; P.done = true; P.end = P.y > 0 ? 'top' : 'bot'; return; }
        if (P.yslit == null && ox < g.xs && P.x >= g.xs) { P.yslit = P.y; if (Math.abs(P.y) > g.ap) { P.x = g.xs; P.done = true; P.end = 'blocked'; return; } }
        if (P.x > g.box[1] || P.x < g.box[0] - 0.01 || Math.abs(P.y) > g.box[3]) { P.done = true; P.end = P.yslit != null && Math.abs(P.yslit) <= g.ap ? 'pass' : 'out'; }
      }
    }
    function advance(P, h, n) {
      const qm = q() / m();
      for (let i = 0; i < n && !P.done; i++) {
        const f = fields(P.x, P.y), k = qm * h / 2, ox = P.x;
        let ux = P.vx + k * f[0], uy = P.vy + k * f[1], uz = P.vz + k * f[2];
        const tx = k * f[3], ty = k * f[4], tz = k * f[5], s = 2 / (1 + tx * tx + ty * ty + tz * tz);
        const px = ux + (uy * tz - uz * ty), py = uy + (uz * tx - ux * tz), pz = uz + (ux * ty - uy * tx);
        ux += s * (py * tz - pz * ty); uy += s * (pz * tx - px * tz); uz += s * (px * ty - py * tx);
        P.vx = ux + k * f[0]; P.vy = uy + k * f[1]; P.vz = uz + k * f[2];
        P.x += P.vx * h; P.y += P.vy * h; P.z += P.vz * h; P.t += h; check(P, ox);
      }
    }
    function tmax() {
      const v = S.v;
      if (mode === 'E') return S.dir === 'perp' ? 0.26 / v : 0.25 / v + 4 * v / (aq() * S.E / m());
      if (mode === 'B') {
        if (S.dir === 'perp') return rad() < 0.16 ? Tc() : Math.min(Tc(), 1.5 / v);
        const vx = v * Math.cos(thr()); return vx > v * 0.03 ? Math.min(0.65 / vx, 40 * Tc()) : Tc();
      }
      return 0.6 / v;
    }
    const hmax = T => Math.min(T / 3000, Tc() / 50);
    // prediction (same model, run ahead)
    let pred = null;
    function predict() {
      const T = tmax(), P = init(), h = hmax(T), N = Math.min(40000, Math.ceil(T / h)), hh = T / N, every = Math.max(1, Math.floor(N / 1500));
      const pts = [[P.x, P.y, P.z]], hs = [[0, P.x, P.y, P.z, P.vx, P.vy, P.vz]];
      for (let i = 0; i < N && !P.done; i++) { advance(P, hh, 1); if (i % every === 0 || P.done) { pts.push([P.x, P.y, P.z]); hs.push([P.t, P.x, P.y, P.z, P.vx, P.vy, P.vz]); } }
      const circ = mode === 'B' && !P.done && (S.dir === 'perp' || S.th >= 89.5 && S.dir === 'angle');
      pred = { pts, hs, T: P.done ? P.t : T, P, circ, h: hh };
    }
    // live state
    let P = null, trail = [], hist = [], ghosts = [], rate = 1, relaunchAt = -1, clock = 0;
    function launch() {
      predict();
      if (trail.length > 2) { ghosts.push(trail); if (ghosts.length > 3) ghosts.shift(); }
      P = init(); trail = [[P.x, P.y, P.z]]; hist = [[0, P.x, P.y, P.z, P.vx, P.vy, P.vz]];
      rate = pred.T / (pred.circ ? 4 : 3.5);
    }
    const changed = () => { if (!ready) return; predict(); relaunchAt = clock + 0.35; };

    // ---------------- UI
    let ready = false, selG = null; const I0 = { v: S.v, E: S.E, B: S.B };
    const r1 = ui.row();
    ui.button(r1, '🚀 أطلق الشحنة', 'go', () => launch());
    ui.button(r1, '🧹 امسح الآثار', '', () => { ghosts = []; });
    const selP = ui.select('الجسيم (الكتلة)', [['p', 'بروتون m = 1.67×10⁻²⁷ kg'], ['e', 'إلكترون m = 9.11×10⁻³¹ kg'], ['a', 'ألفا m = 6.64×10⁻²⁷ kg ، 2e']], S.pk, k => {
      if (!ready) return; S.pk = k; S.sg = k === 'e' ? '-' : '+';
      if (mode !== 'EB') { const d = defaults(k); sv.set(d.v); if (d.E && sE) sE.set(d.E); if (d.B && sB) sB.set(d.B); }
      syncBtns(); launch();
    });
    const r2 = ui.row();
    const bPos = ui.button(r2, '+ شحنة موجبة', '', () => { S.sg = '+'; syncBtns(); launch(); });
    const bNeg = ui.button(r2, '− شحنة سالبة', '', () => { S.sg = '-'; syncBtns(); launch(); });
    if (mode === 'E') ui.select('اتجاه الحركة', [['perp', 'عمودية على خطوط المجال'], ['para', 'موازية لخطوط المجال']], S.dir, k => { S.dir = k; if (ready) { ghosts = []; if (selG) selG.set(k === 'para' ? 'vt' : 'yx'); launch(); } });
    let sTh = null;
    if (mode === 'B') {
      ui.select('اتجاه السرعة نسبة إلى B', [['perp', 'عمودية (θ = 90°)'], ['para', 'موازية (θ = 0°)'], ['angle', 'بزاوية θ (مسار حلزوني)']], S.dir, k => { S.dir = k; if (sTh) sTh.el.style.display = k === 'angle' ? '' : 'none'; if (ready) { ghosts = []; launch(); } });
      sTh = ui.slider('الزاوية θ بين v و B', 0, 90, 1, S.th, v => v + '°', v => { S.th = v; changed(); });
      sTh.el.style.display = S.dir === 'angle' ? '' : 'none';
    }
    const sv = logS(ui, 'سرعة القذف v', 1e4, 1e7, S.v, v => fx(v / 1e5, 3) + ' ×10⁵ m/s', v => { S.v = v; changed(); });
    const sE = mode !== 'B' ? logS(ui, 'شدة المجال الكهربائي E', 10, 1e5, S.E, v => fx(v / 1e3, 3) + ' kV/m', v => { S.E = v; changed(); }) : null;
    const sB = mode !== 'E' ? logS(ui, 'كثافة الفيض المغناطيسي B', 1e-5, 1, S.B, v => sci(v, 3) + ' T', v => { S.B = v; changed(); }) : null;
    const r3 = ui.row();
    let bEf = null, bBf = null;
    if (mode !== 'B') bEf = ui.button(r3, '', '', () => { S.eflip = !S.eflip; syncBtns(); changed(); relaunchAt = clock; });
    if (mode !== 'E') bBf = ui.button(r3, '', '', () => { S.into = !S.into; syncBtns(); changed(); relaunchAt = clock; });
    if (mode === 'EB') { const r4 = ui.row(); ui.button(r4, '🎯 اضبط السرعة v = E/B', 'gold wide', () => { sv.set(+(S.E / S.B).toPrecision(4)); relaunchAt = clock; }); }
    const gopts = mode === 'EB' ? [['Fv', 'القوتان FE و FB – السرعة'], ['yx', 'المسار y – x'], ['vt', 'السرعة – الزمن']]
      : [['yx', 'المسار y – x'], ['vt', 'السرعة ومركبتاها – الزمن']];
    selG = ui.select('المخطط', gopts, S.graph, k => { S.graph = k; });
    const GC = ui.graph();
    const MK = mode === 'E' ? (S.dir === 'perp' ? 1 : 2) : 0;
    const M = ui.meters(mode === 'E' ? [['F', 'القوة F = qE (N)'], ['a', 'التعجيل a = F/m (m/s²)'], ['v', 'السرعة الآنية |v| (×10⁵ m/s)'], ['K', 'الطاقة الحركية KE (eV)'], ['y', 'الانحراف / الإزاحة (cm)'], ['t', 'زمن البقاء في المجال']]
      : mode === 'B' ? [['F', 'FB = qvB sinθ (N)'], ['a', 'التعجيل المركزي (m/s²)'], ['r', 'نصف القطر r = mv⊥/qB'], ['T', 'الزمن الدوري T = 2πm/qB'], ['v', 'مقدار السرعة |v| (×10⁵ m/s)'], ['p', 'الخطوة / عدد الدورات']]
        : [['FE', 'FE = qE (N)'], ['FB', 'FB = qvB (N)'], ['F', 'محصلة قوة لورنز (N)'], ['v0', 'السرعة المنتقاة E/B (×10⁵)'], ['v', 'السرعة الآنية (×10⁵ m/s)'], ['y', 'الانحراف عند الشق (mm)']]);
    ui.note(mode === 'E'
      ? '<b>وزاري:</b> إذا تحرك جسيم موجب عمودياً على مجال كهربائي منتظم يتأثر بقوة <b>F = qE</b> بمستوٍ <b>موازٍ لخطوط المجال</b> فينحرف ويتخذ <b>مساراً مقوساً</b> نحو اللوح السالب. جرّب: اعكس الشحنة، ضاعف E وراقب الانحراف يتضاعف، ثم اختر الحركة الموازية فتتغير السرعة فقط دون انحراف.'
      : mode === 'B'
        ? '<b>وزاري:</b> القوة المغناطيسية <b>F = q(v×B)</b> ومقدارها <b>qvB sinθ</b> عمودية دائماً على السرعة فلا تبذل شغلاً: يتغير <b>اتجاه</b> السرعة لا <b>مقدارها</b> (لاحظ مخطط السرعة). المسار <b>دائري</b> عندما v ⟂ B، ومستقيم عندما v ∥ B (sin0 = 0). <b>كيف تميّز المجالين عملياً؟</b> إذا انحرف الجسيم موازياً لخطوط المجال فهو كهربائي، وإذا انحرف عمودياً عليها (مسار دائري) فهو مغناطيسي.'
        : '<b>قوة لورنز:</b> F = qE + q(v×B). في منتقي السرعة يكون FB معاكساً لـ FE وعلى خط فعل مشترك؛ وعندما <b>FE = FB</b> أي <b>v = E/B</b> يسير الجسيم بخط مستقيم وينفذ من الشق. لاحظ أن هذا الشرط <b>لا يعتمد على الشحنة ولا الكتلة</b>: جرّب البروتون والإلكترون والألفا بالسرعة نفسها.');
    function syncBtns() {
      bPos.className = 'ph-btn ' + (S.sg === '+' ? 'on' : ''); bNeg.className = 'ph-btn ' + (S.sg === '-' ? 'on' : '');
      if (bEf) bEf.textContent = '⇅ اعكس المجال E';
      if (bBf) { bBf.textContent = mode === 'B' && S.dir !== 'perp' ? '' : (S.into ? 'B: داخل الصفحة ⊗' : 'B: خارج الصفحة ⊙'); bBf.style.display = mode === 'B' && S.dir !== 'perp' ? 'none' : ''; }
      if (mode === 'E' || mode === 'EB') bEf.className = 'ph-btn ' + (S.eflip ? 'gold' : '');
    }
    ready = true; sv.set(I0.v); if (sE) sE.set(I0.E); if (sB) sB.set(I0.B); syncBtns(); launch(); relaunchAt = -1;

    // ---------------- drawing helpers
    let VW = null;
    const k3 = 0.55, c3 = Math.cos(35 * Math.PI / 180), s3 = Math.sin(35 * Math.PI / 180);
    const is3 = () => mode === 'B' && S.dir !== 'perp';
    const pr = (x, y, z) => is3() ? [x - k3 * z * c3, y - k3 * z * s3] : [x, y];
    function bounds() {
      if (mode === 'E') return S.dir === 'perp' ? G.Ep.box : G.Ea.box;
      if (mode === 'EB') return G.EB.box;
      if (!is3()) return G.Bp.box;
      const R = G.B3.R, e = k3 * R; return [-e * c3 - 0.01, G.B3.X + e * c3 + 0.01, -R - e * s3 - 0.01, R + e * s3 + 0.01];
    }
    function setView(w, h) {
      const [x0, x1, y0, y1] = bounds(), top = w >= 640 ? 52 : 62, L = 14, bot = h - getCapH(api, h), aw = w - 2 * L, ah = Math.max(90, bot - top);
      const sc = Math.min(aw / (x1 - x0), ah / (y1 - y0)), ox = L + (aw - (x1 - x0) * sc) / 2, oy = top + (ah - (y1 - y0) * sc) / 2;
      VW = { sc, X: x => ox + (x - x0) * sc, Y: y => oy + (y1 - y) * sc };
    }
    const sp = (x, y, z) => { const [a, b] = pr(x, y, z || 0); return [VW.X(a), VW.Y(b)]; };
    function path(g, pts, col, wdt, dash, alpha) {
      if (pts.length < 2) return; g.save(); g.strokeStyle = col; g.lineWidth = wdt; g.globalAlpha = alpha == null ? 1 : alpha; if (dash) g.setLineDash(dash);
      g.beginPath(); pts.forEach((p, i) => { const [x, y] = sp(p[0], p[1], p[2]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.restore();
    }
    function plate(g, x0, y0, x1, y1, sign) {
      g.save(); g.fillStyle = sign > 0 ? '#7f1d1d' : '#1e3a8a'; g.strokeStyle = sign > 0 ? '#f87171' : '#60a5fa'; g.lineWidth = 1.5;
      g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeRect(x0, y0, x1 - x0, y1 - y0); g.restore();
      const horiz = (x1 - x0) > (y1 - y0), n = Math.max(2, Math.floor((horiz ? x1 - x0 : y1 - y0) / 28));
      for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; H.text(g, sign > 0 ? '+' : '−', horiz ? x0 + t * (x1 - x0) : (x0 + x1) / 2, horiz ? (y0 + y1) / 2 : y0 + t * (y1 - y0), { s: 13, c: '#fff', dir: 'ltr' }); }
    }
    function crosses(g, x0, y0, x1, y1, into, alpha) {
      const step = 30; g.save(); g.globalAlpha = alpha; g.strokeStyle = g.fillStyle = '#a78bfa'; g.lineWidth = 1.4;
      for (let x = x0 + step / 2; x < x1; x += step) for (let y = y0 + step / 2; y < y1; y += step) {
        if (into) { g.beginPath(); g.moveTo(x - 4, y - 4); g.lineTo(x + 4, y + 4); g.moveTo(x + 4, y - 4); g.lineTo(x - 4, y + 4); g.stroke(); }
        else { g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill(); }
      }
      g.restore();
    }
    function gun(g, x, y, ang) {
      g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = '#334155'; g.strokeStyle = '#94a3b8'; g.lineWidth = 1.2; H.rr(g, -34, -9, 30, 18, 4); g.fill(); g.stroke(); g.fillRect(-6, -4, 8, 8); g.restore();
    }
    function drawParticle(g) {
      const [x, y] = sp(P.x, P.y, P.z), R = PART[S.pk].r, c = S.sg === '+' ? COL.pos : COL.neg;
      g.save(); g.shadowColor = c; g.shadowBlur = 12; g.fillStyle = c; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.restore();
      H.text(g, S.sg === '+' ? '+' : '−', x, y, { s: R > 6 ? 12 : 11, c: '#fff', dir: 'ltr' });
      // vectors
      const sp3 = (vx, vy, vz) => { const [a, b] = pr(vx, vy, vz); return [a, -b]; };
      const vm = Math.hypot(P.vx, P.vy, P.vz); if (vm > 0) { const L = clamp(48 * vm / S.v, 14, 95), [a, b] = sp3(P.vx, P.vy, P.vz), n = Math.hypot(a, b) || 1; arrowLbl(g, x, y, a / n * L, b / n * L, COL.v, 'v'); }
      const f = fields(P.x, P.y), Q = q();
      const FE = [Q * f[0], Q * f[1], Q * f[2]];
      const FB = [Q * (P.vy * f[5] - P.vz * f[4]), Q * (P.vz * f[3] - P.vx * f[5]), Q * (P.vx * f[4] - P.vy * f[3])];
      const mE = Math.hypot(...FE), mB = Math.hypot(...FB), mx = Math.max(mE, mB, 1e-40);
      const drawF = (F, mag, c, l) => { if (mag < mx * 0.02 || mag === 0) return; const [a, b] = sp3(F[0], F[1], F[2]), n = Math.hypot(a, b); if (n < 1e-30 * mag) return; const L = 55 * mag / mx; arrowLbl(g, x, y, a / n * L, b / n * L, c, l, 3); };
      drawF(FE, mE, COL.FE, 'FE'); drawF(FB, mB, COL.FB, 'FB');
      if (mode === 'EB' && mE > 0 && mB > 0) { const Fn = [FE[0] + FB[0], FE[1] + FB[1], FE[2] + FB[2]], mn = Math.hypot(...Fn); if (mn > mx * 0.04) { const [a, b] = sp3(...Fn), n = Math.hypot(a, b); g.save(); g.setLineDash([4, 3]); arrowLbl(g, x + 14, y, a / n * 55 * mn / mx, b / n * 55 * mn / mx, COL.net, 'F'); g.restore(); } }
      return { mE, mB };
    }
    function scaleBar(g, w, h) {
      const len = VW.sc * 0.01 >= 25 ? 0.01 : VW.sc * 0.05 >= 25 ? 0.05 : 0.1, px = len * VW.sc, x = 18, y = h - getCapH(api, h) - 8;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - 4); g.lineTo(x, y); g.lineTo(x + px, y); g.lineTo(x + px, y - 4); g.stroke();
      H.text(g, (len * 100) + ' cm', x + px + 6, y - 4, { s: 11, c: '#cbd5e1', a: 'left', dir: 'ltr' });
    }

    // ---------------- caption
    function caption(fr) {
      const pos = S.sg === '+', nm = PNAME[S.pk][pos ? 0 : 1], Fq = mode !== 'B' ? aq() * S.E : 0;
      if (mode === 'E' && S.dir === 'perp') {
        const topPos = !S.eflip, towardTop = (pos && !topPos) || (!pos && topPos);
        if (P.end === 'top' || P.end === 'bot') { const pl = (P.end === 'top') === topPos ? 'الموجب' : 'السالب'; return `اصطدم ال${nm} <b>باللوح ${pl}</b>: الانحراف ½at² أكبر من نصف البعد بين اللوحين. لكي يعبر: <b>قلّل E</b> أو <b>زد v</b> (زمن بقائه L/v أقل) أو اختر جسيماً أثقل.`; }
        if (P.x < 0) return `ال${nm} لم يدخل المجال بعد: لا قوة عليه، فيتحرك <b>بخط مستقيم وبسرعة ثابتة</b>.`;
        if (P.x <= G.Ep.L) return `ال${nm} يتحرك عمودياً على خطوط المجال فيتأثر بقوة ثابتة <b>F = qE = ${sci(Fq)} N</b> <b>موازية لخطوط المجال</b> ${pos ? 'وباتجاهه' : 'وعكس اتجاهه'} نحو اللوح ${towardTop === topPos ? 'الموجب' : 'السالب'}؛ المركبة الأفقية للسرعة ثابتة والعمودية تتزايد بانتظام، فيتخذ <b>مساراً مقوساً (قطعاً مكافئاً)</b>.`;
        return `خرج ال${nm} من المجال منحرفاً بمقدار <b>${fx(Math.abs(P.yout || 0) * 100, 2)} cm</b> = ½(qE/m)(L/v)². بعد خروجه لا قوة عليه فيسير <b>بخط مستقيم</b> باتجاه سرعته لحظة الخروج.`;
      }
      if (mode === 'E') {
        const same = (pos ? 1 : -1) * (S.eflip ? -1 : 1) > 0, W = q() * (S.eflip ? -1 : 1) * S.E * G.Ea.D / QE;
        if (P.end === 'back') return `توقف ال${nm} لحظياً بعد <b>${fx((P.xturn || 0) * 100, 2)} cm</b> ثم عاد: القوة عكس حركته، وطاقته الحركية <b>${sci(0.5 * m() * S.v * S.v / QE)} eV</b> أقل من الشغل اللازم <b>|q|Ed = ${sci(Math.abs(W))} eV</b>.`;
        if (P.end === 'pass' || P.x > G.Ea.D) return `عبر ال${nm} المجال على امتداد خطوطه دون انحراف، وتغيرت طاقته الحركية بمقدار الشغل <b>ΔKE = qEd = ${W > 0 ? '+' : ''}${sci(W)} eV</b>، ${W > 0 ? 'فازدادت سرعته' : 'فتناقصت سرعته'}.`;
        if (P.x < 0) return `ال${nm} يتجه نحو ثقب في اللوح ليدخل المجال <b>موازياً لخطوطه</b>.`;
        return `ال${nm} يتحرك <b>موازياً لخطوط المجال</b>: القوة <b>F = qE = ${sci(Fq)} N</b> على خط حركته نفسه ${same ? '<b>وباتجاه سرعته فيتعجل</b>' : '<b>وعكس سرعته فيتباطأ</b>'}؛ لا يوجد انحراف جانبي.`;
      }
      if (mode === 'B') {
        const F = aq() * S.v * S.B * Math.sin(thr()), r = rad();
        if (S.dir === 'para') return `السرعة <b>موازية</b> للمجال (θ = 0°) ⇒ sin0 = 0 ⇒ <b>FB = 0</b>: يتحرك ال${nm} بخط مستقيم وبسرعة ثابتة كأن المجال غير موجود.`;
        if (S.dir === 'angle') return `v تصنع زاوية θ = ${S.th}° مع B: المركبة الموازية <b>v cosθ</b> لا تتأثر، والعمودية <b>v sinθ</b> تتأثر بقوة <b>${sci(F)} N</b> تدوّرها، فيتخذ ال${nm} <b>مساراً حلزونياً</b> نصف قطره ${fx(r * 100, 2)} cm حول خطوط المجال.`;
        if (P.end === 'out') return `القوة المغناطيسية <b>${sci(F)} N</b> عمودية على v، لكن نصف القطر <b>r = mv/qB = ${fx(r * 100, 1)} cm</b> كبير فخرج ال${nm} من منطقة المجال بمسار مقوس. زد B أو قلّل v ليكمل دائرة.`;
        return `القوة <b>FB = qvB = ${sci(F)} N</b> عمودية دائماً على السرعة فتغير <b>اتجاهها لا مقدارها</b> ⇒ <b>مسار دائري</b> r = mv/qB = <b>${fx(r * 100, 2)} cm</b>، يدور ${curveDir() > 0 ? 'عكس' : 'مع'} عقارب الساعة (${pos ? 'موجب' : 'سالب'}، B ${S.into ? 'داخل' : 'خارج'} الصفحة).`;
      }
      const FE = aq() * S.E, FB = aq() * S.v * S.B, v0 = S.E / S.B, opp = S.eflip === !S.into;
      if (P.end === 'top' || P.end === 'bot') return `اصطدم ال${nm} بأحد اللوحين: محصلة قوة لورنز لم تكن صفراً (FE ≠ FB) فانحرف. السرعة التي تعبر دون انحراف <b>v = E/B = ${fx(v0 / 1e5, 3)}×10⁵ m/s</b>.`;
      if (P.end === 'blocked') return `انحرف ال${nm} بمقدار ${fx((P.yslit || 0) * 1000, 2)} mm فاصطدم بحافة الشق ولم يُنتقَ. فقط الجسيمات ذات السرعة <b>v = E/B</b> تنفذ.`;
      if (!opp) return `القوتان FE و FB <b>بالاتجاه نفسه</b> (عكست أحد المجالين) فتتجمعان ولا يمكن أن تتلاشيا، فينحرف ال${nm} مهما كانت سرعته.`;
      const d = (FB - FE) / Math.max(FE, FB);
      if (Math.abs(d) < 0.02) return `<b>FE = FB</b> (${sci(FE)} N): القوتان متساويتان مقداراً ومتعاكستان على خط فعل مشترك ⇒ <b>محصلة قوة لورنز صفر</b>، فيسير ال${nm} <b>بخط مستقيم</b> وينفذ من الشق؛ v = E/B.`;
      return d > 0 ? `v أكبر من E/B ⇒ <b>FB = qvB (${sci(FB)} N) أكبر من FE = qE (${sci(FE)} N)</b>، فتنحرف الشحنة باتجاه القوة المغناطيسية.`
        : `v أصغر من E/B ⇒ <b>FE = qE (${sci(FE)} N) أكبر من FB = qvB (${sci(FB)} N)</b>، فتنحرف الشحنة باتجاه القوة الكهربائية.`;
    }

    // ---------------- graph
    function graph() {
      const [tk, tu] = tunit(pred.T);
      if (S.graph === 'Fv' && mode === 'EB') {
        const v0 = S.E / S.B, vmax = Math.max(2 * v0, 1.3 * S.v) / 1e5, FE = aq() * S.E, Fmax = Math.max(aq() * vmax * 1e5 * S.B, FE) * 1.1;
        const ex = Math.floor(Math.log10(Fmax)), u = Math.pow(10, ex);
        const Pl = H.plot(GC, { x0: 0, x1: vmax, y0: 0, y1: Fmax / u, xl: 'v (×10⁵ m/s)', yl: 'F (×10' + String(ex).split('').map(c => SUP[c]).join('') + ' N)', xt: [+(v0 / 1e5).toPrecision(3)] });
        const g = Pl.g; g.lineWidth = 2.5; g.strokeStyle = COL.FE; g.beginPath(); g.moveTo(Pl.X(0), Pl.Y(FE / u)); g.lineTo(Pl.X(vmax), Pl.Y(FE / u)); g.stroke();
        g.strokeStyle = COL.FB; g.beginPath(); g.moveTo(Pl.X(0), Pl.Y(0)); g.lineTo(Pl.X(vmax), Pl.Y(aq() * vmax * 1e5 * S.B / u)); g.stroke();
        g.setLineDash([3, 3]); g.strokeStyle = '#94a3b8'; g.lineWidth = 1; g.beginPath(); g.moveTo(Pl.X(v0 / 1e5), Pl.Y(0)); g.lineTo(Pl.X(v0 / 1e5), Pl.Y(FE / u)); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#fff'; g.beginPath(); g.arc(Pl.X(S.v / 1e5), Pl.Y(aq() * S.v * S.B / u), 5, 0, 7); g.fill();
        H.text(g, 'FE = qE', Pl.X(vmax * 0.82), Pl.Y(FE / u) - 9, { s: 11, c: COL.FE, dir: 'ltr' });
        H.text(g, 'FB = qvB', Pl.X(vmax * 0.3), Pl.Y(aq() * vmax * 0.3e5 * S.B / u) - 12, { s: 11, c: COL.FB, dir: 'ltr' });
        H.text(g, 'E/B', Pl.X(v0 / 1e5) + 16, Pl.Y(FE / u) + 12, { s: 11, c: '#e2e8f0', dir: 'ltr' });
        return;
      }
      if (S.graph === 'yx') {
        const [x0, x1, y0, y1] = is3() ? [0, G.B3.X, -G.B3.R, G.B3.R] : bounds();
        const Pl = H.plot(GC, { x0: x0 * 100, x1: x1 * 100, y0: y0 * 100, y1: y1 * 100, xl: 'x (cm)', yl: 'y (cm)', xt: [] });
        const g = Pl.g, ln = (pts, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => { const X = Pl.X(p[0] * 100), Y = Pl.Y(p[1] * 100); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); g.restore(); };
        if (mode === 'E' && S.dir === 'perp') { g.fillStyle = '#64748b'; [1, -1].forEach(s => g.fillRect(Pl.X(0), Pl.Y(s * 3) - 1.5, Pl.X(10) - Pl.X(0), 3)); }
        if (mode === 'EB') { g.fillStyle = '#64748b'; [1, -1].forEach(s => g.fillRect(Pl.X(0), Pl.Y(s * 2) - 1.5, Pl.X(12) - Pl.X(0), 3)); }
        ln(pred.pts, '#64748b', 1.5, [4, 3]); ln(trail, S.sg === '+' ? COL.pos : COL.neg, 2.5);
        return;
      }
      // speed and components vs time
      const vm = Math.max(S.v, ...pred.hs.map(h => Math.hypot(h[4], h[5], h[6]))) * 1.15 / 1e5, sym = mode !== 'E' || S.dir === 'perp';
      let t0 = 0, t1 = pred.T; const tn = P.t; if (pred.circ) { t1 = Math.max(2 * pred.T, tn); t0 = t1 - 2 * pred.T; }
      const Pl = H.plot(GC, { x0: t0 * tk, x1: t1 * tk, y0: sym ? -vm : (Math.min(0, ...pred.hs.map(h => h[4])) / 1e5 * 1.1), y1: vm, xl: 't (' + tu + ')', yl: 'v (×10⁵ m/s)', xt: [] });
      const g = Pl.g;
      const ln = (sel, c, w) => { g.save(); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); let st = false; hist.forEach(h => { if (h[0] < t0) return; const X = Pl.X(h[0] * tk), Y = Pl.Y(sel(h) / 1e5); st ? g.lineTo(X, Y) : (g.moveTo(X, Y), st = true); }); g.stroke(); g.restore(); };
      ln(h => h[4], '#22d3ee', 1.6); ln(h => is3() ? Math.hypot(h[5], h[6]) : h[5], '#fb923c', 1.6); ln(h => Math.hypot(h[4], h[5], h[6]), COL.v, 3);
      H.text(g, '|v|', Pl.f.w - 30, 12, { s: 11, c: COL.v, dir: 'ltr' }); H.text(g, 'vx', Pl.f.w - 58, 12, { s: 11, c: '#22d3ee', dir: 'ltr' }); H.text(g, is3() ? 'v⊥' : 'vy', Pl.f.w - 84, 12, { s: 11, c: '#fb923c', dir: 'ltr' });
    }

    return {
      step(dt) {
        clock += dt;
        if (relaunchAt >= 0 && clock >= relaunchAt) { relaunchAt = -1; launch(); }
        if (P && !P.done) {
          const Ht = dt * rate, n = Math.min(8000, Math.max(1, Math.ceil(Ht / hmax(pred.T))));
          advance(P, Ht / n, n);
          trail.push([P.x, P.y, P.z]); if (trail.length > 2500) trail.shift();
          hist.push([P.t, P.x, P.y, P.z, P.vx, P.vy, P.vz]); if (hist.length > 2500) hist.shift();
        }
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h); api.cap(caption()); setView(w, h);
        const into = S.into;
        if (mode === 'E' && S.dir === 'perp') {
          const gg = G.Ep, xa = VW.X(0), xb = VW.X(gg.L), yt = VW.Y(gg.d / 2), yb = VW.Y(-gg.d / 2), sgnTop = S.eflip ? -1 : 1;
          g.fillStyle = 'rgba(250,204,21,.04)'; g.fillRect(xa, yt, xb - xa, yb - yt);
          const nA = Math.max(3, Math.floor((xb - xa) / 34)), al = clamp(0.25 + Math.log10(S.E / 10) / 4 * 0.6, 0.2, 0.85);
          g.save(); g.globalAlpha = al; for (let i = 0; i < nA; i++) { const x = xa + (i + 0.5) * (xb - xa) / nA; S.eflip ? H.arrow(g, x, yb - 4, x, yt + 4, COL.FE, 1.4, 7) : H.arrow(g, x, yt + 4, x, yb - 4, COL.FE, 1.4, 7); } g.restore();
          plate(g, xa, yt - 10, xb, yt, sgnTop); plate(g, xa, yb, xb, yb + 10, -sgnTop);
          H.text(g, `E = ${fx(S.E / 1e3, 3)} kV/m`, xb + 8, (yt + yb) / 2, { s: 12, c: COL.FE, a: 'left', dir: 'ltr' });
          H.text(g, 'L = 10 cm', (xa + xb) / 2, yb + 22, { s: 11, c: '#94a3b8', dir: 'ltr' });
          gun(g, VW.X(-0.04), VW.Y(0), 0);
        } else if (mode === 'E') {
          const gg = G.Ea, xa = VW.X(0), xb = VW.X(gg.D), yt = VW.Y(gg.hh), yb = VW.Y(-gg.hh), hy = gg.hole * VW.sc, cy = VW.Y(0), sgnL = S.eflip ? -1 : 1;
          g.fillStyle = 'rgba(250,204,21,.04)'; g.fillRect(xa, yt, xb - xa, yb - yt);
          const nA = Math.max(3, Math.floor((yb - yt) / 30)), al = clamp(0.25 + Math.log10(S.E / 10) / 4 * 0.6, 0.2, 0.85);
          g.save(); g.globalAlpha = al; for (let i = 0; i < nA; i++) { const y = yt + (i + 0.5) * (yb - yt) / nA; if (Math.abs(y - cy) < 8) continue; S.eflip ? H.arrow(g, xb - 6, y, xa + 6, y, COL.FE, 1.4, 7) : H.arrow(g, xa + 6, y, xb - 6, y, COL.FE, 1.4, 7); } g.restore();
          plate(g, xa - 10, yt, xa, cy - hy, sgnL); plate(g, xa - 10, cy + hy, xa, yb, sgnL); plate(g, xb, yt, xb + 10, cy - hy, -sgnL); plate(g, xb, cy + hy, xb + 10, yb, -sgnL);
          H.text(g, `E = ${fx(S.E / 1e3, 3)} kV/m`, (xa + xb) / 2, yt - 12, { s: 12, c: COL.FE, dir: 'ltr' });
          H.text(g, 'd = 10 cm', (xa + xb) / 2, yb + 14, { s: 11, c: '#94a3b8', dir: 'ltr' });
          gun(g, VW.X(-0.04), VW.Y(0), 0);
          if (P.xturn != null && P.end === 'back') { const X = VW.X(P.xturn); g.strokeStyle = '#fca5a5'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X, cy - 26); g.lineTo(X, cy + 26); g.stroke(); g.setLineDash([]); H.text(g, 'نقطة التوقف v = 0', X, cy - 34, { s: 11, c: '#fca5a5' }); }
        } else if (mode === 'B' && !is3()) {
          const b = G.Bp.box, x0 = VW.X(b[0]), x1 = VW.X(b[1]), y0 = VW.Y(b[3]), y1 = VW.Y(b[2]);
          g.fillStyle = 'rgba(167,139,250,.05)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeStyle = 'rgba(167,139,250,.35)'; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
          crosses(g, x0, y0, x1, y1, into, clamp(0.3 + Math.log10(S.B / 1e-5) / 5 * 0.5, 0.25, 0.8));
          H.text(g, `B = ${sci(S.B)} T ${into ? '(داخل الصفحة ⊗)' : '(خارج الصفحة ⊙)'}`, x0 + 6, y1 - 12, { s: 12, c: '#c4b5fd', a: 'left' });
          const st = init(); gun(g, VW.X(st.x), VW.Y(st.y), 0);
          const r = rad(); if (r < 0.16 && pred.circ) { const cx = VW.X(0.25), cyy = VW.Y(0); g.fillStyle = '#e2e8f0'; g.beginPath(); g.arc(cx, cyy, 2.5, 0, 7); g.fill(); g.setLineDash([3, 3]); g.strokeStyle = '#e2e8f0'; g.beginPath(); g.moveTo(cx, cyy); const [px, py] = sp(P.x, P.y); g.lineTo(px, py); g.stroke(); g.setLineDash([]); H.text(g, `r = ${fx(r * 100, 2)} cm`, cx, cyy + 14, { s: 12, c: '#e2e8f0', dir: 'ltr' }); }
        } else if (mode === 'B') {
          const X = G.B3.X, R = G.B3.R, cr = [[-R, -R], [R, -R], [R, R], [-R, R]];
          g.save(); g.strokeStyle = 'rgba(167,139,250,.35)'; g.lineWidth = 1;
          [0, X].forEach(xx => { g.beginPath(); cr.forEach(([y, z], i) => { const [a, bb] = sp(xx, y, z); i ? g.lineTo(a, bb) : g.moveTo(a, bb); }); g.closePath(); g.stroke(); });
          cr.forEach(([y, z]) => { const [a, bb] = sp(0, y, z), [c, d] = sp(X, y, z); g.beginPath(); g.moveTo(a, bb); g.lineTo(c, d); g.stroke(); });
          g.restore();
          g.save(); g.globalAlpha = 0.45; [[-0.1, -0.1], [0.1, -0.1], [0, 0.1], [-0.1, 0.1], [0.1, 0.1], [0, -0.1]].forEach(([y, z]) => { const [a, bb] = sp(0.03, y, z), [c, d] = sp(X - 0.03, y, z); H.arrow(g, a, bb, c, d, '#a78bfa', 1.3, 8); }); g.restore();
          H.text(g, `B = ${sci(S.B)} T  →  (باتجاه المحور x)  —  منظور ثلاثي الأبعاد`, VW.X(0), VW.Y(-R - 0.06), { s: 12, c: '#c4b5fd', a: 'left' });
          const s0 = init(), [ga, gb] = sp(s0.x, s0.y, s0.z); gun(g, ga, gb, -Math.atan2(Math.sin(thr()), Math.cos(thr())));
        } else {
          const gg = G.EB, xa = VW.X(0), xb = VW.X(gg.L), yt = VW.Y(gg.d / 2), yb = VW.Y(-gg.d / 2), sgnTop = S.eflip ? -1 : 1;
          g.fillStyle = 'rgba(167,139,250,.05)'; g.fillRect(xa, yt, xb - xa, yb - yt);
          crosses(g, xa, yt, xb, yb, into, 0.5);
          const nA = Math.max(3, Math.floor((xb - xa) / 46)); g.save(); g.globalAlpha = 0.5; for (let i = 0; i < nA; i++) { const x = xa + (i + 0.5) * (xb - xa) / nA + 15; S.eflip ? H.arrow(g, x, yb - 3, x, yt + 3, COL.FE, 1.3, 7) : H.arrow(g, x, yt + 3, x, yb - 3, COL.FE, 1.3, 7); } g.restore();
          plate(g, xa, yt - 10, xb, yt, sgnTop); plate(g, xa, yb, xb, yb + 10, -sgnTop);
          const xs = VW.X(gg.xs), ap = gg.ap * VW.sc, cy = VW.Y(0);
          g.fillStyle = '#475569'; g.fillRect(xs - 3, VW.Y(gg.box[3]), 6, cy - ap - VW.Y(gg.box[3])); g.fillRect(xs - 3, cy + ap, 6, VW.Y(gg.box[2]) - cy - ap);
          H.text(g, 'شق', xs, VW.Y(gg.box[3]) - 10, { s: 12, c: '#cbd5e1' });
          H.text(g, `E = ${fx(S.E / 1e3, 3)} kV/m   B = ${sci(S.B)} T ${into ? '⊗' : '⊙'}`, (xa + xb) / 2, yt - 24, { s: 12, c: '#e2e8f0', dir: 'ltr' });
          H.text(g, 'مصدر الجسيمات', VW.X(-0.03), cy + 26, { s: 11, c: '#94a3b8' });
          gun(g, VW.X(-0.04), cy, 0);
        }
        // predicted path, ghosts, trail
        path(g, pred.pts, '#94a3b8', 1.4, [5, 4], 0.7);
        ghosts.forEach((t, i) => path(g, t, S.sg === '+' ? COL.pos : COL.neg, 1.6, null, 0.15 + 0.08 * i));
        if (is3()) { // depth cue: darker when behind
          for (let i = 1; i < trail.length; i++) { const a = trail[i - 1], b = trail[i], [x1, y1] = sp(...a), [x2, y2] = sp(...b); g.strokeStyle = S.sg === '+' ? COL.pos : COL.neg; g.globalAlpha = clamp(0.55 + b[2] / G.B3.R * 0.45, 0.2, 1); g.lineWidth = 2.6; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
          g.globalAlpha = 1;
        } else path(g, trail, S.sg === '+' ? COL.pos : COL.neg, 2.6);
        if (P.done && (P.end === 'top' || P.end === 'bot' || P.end === 'blocked')) { const [x, y] = sp(P.x, P.y); g.strokeStyle = '#fde047'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 12 + 3 * Math.sin(clock * 8), 0, 7); g.stroke(); }
        drawParticle(g);
        if (mode === 'E' && S.dir === 'perp' && P.yout != null) { const X = VW.X(G.Ep.L) + 4, Y0 = VW.Y(0), Y1 = VW.Y(P.yout); g.strokeStyle = '#fde047'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X, Y0); g.lineTo(X, Y1); g.stroke(); H.text(g, 'Δy', X + 14, (Y0 + Y1) / 2, { s: 12, c: '#fde047', dir: 'ltr' }); }
        // info (top-left; top-right is reserved for the watermark)
        const pos = S.sg === '+', nm = PNAME[S.pk][pos ? 0 : 1];
        const qs = `q = ${pos ? '+' : '−'}${PART[S.pk].z === 2 ? '2' : ''}e`, ms = `m = ${sci(m())} kg`, ts = `t = ${tfmt(P.t)}`, sl = `الحركة معروضة أبطأ ${sci(1 / Math.max(rate, 1e-30), 2)} مرة`;
        if (w >= 640) { H.text(g, `${nm}:  ${qs} ،  ${ms}`, 14, 16, { s: 13, c: pos ? '#fca5a5' : '#7dd3fc', a: 'left' }); H.text(g, `${ts}   —   ${sl}`, 14, 37, { s: 12, c: '#94a3b8', a: 'left' }); }
        else { H.text(g, `${nm}: ${qs}`, 10, 14, { s: 12, c: pos ? '#fca5a5' : '#7dd3fc', a: 'left' }); H.text(g, ms, 10, 31, { s: 11, c: pos ? '#fca5a5' : '#7dd3fc', a: 'left', dir: 'ltr' }); H.text(g, `${ts} — ${sl}`, 10, 48, { s: 11, c: '#94a3b8', a: 'left' }); }
        scaleBar(g, w, h);
        // meters
        const vm = Math.hypot(P.vx, P.vy, P.vz), KE = 0.5 * m() * vm * vm / QE;
        if (mode === 'E') {
          const F = aq() * S.E; M.F.textContent = sci(F); M.a.textContent = sci(F / m()); M.v.textContent = fx(vm / 1e5, 3); M.K.textContent = sci(KE);
          if (S.dir === 'perp') { const tin = G.Ep.L / S.v, yp = 0.5 * F / m() * tin * tin; M.y.textContent = P.yout != null ? fx(Math.abs(P.yout) * 100, 3) : (yp * 100 >= 3 ? 'يصطدم' : 'متوقع ' + fx(yp * 100, 2)); M.t.textContent = tfmt(tin); }
          else { M.y.textContent = fx(Math.max(0, Math.min(P.x, G.Ea.D)) * 100, 2); M.t.textContent = P.tin == null ? '—' : tfmt((P.tout != null ? P.tout : P.t) - P.tin); }
        } else if (mode === 'B') {
          const F = aq() * S.v * S.B * Math.sin(thr()), r = rad(), T = Tc();
          M.F.textContent = sci(F); M.a.textContent = sci(F / m()); M.r.textContent = S.dir === 'para' ? '∞ (مستقيم)' : (r >= 1 ? fx(r, 3) + ' m' : fx(r * 100, 3) + ' cm');
          M.T.textContent = tfmt(T); M.v.textContent = fx(vm / 1e5, 4);
          M.p.textContent = S.dir === 'perp' ? 'دورات: ' + Math.floor(P.t / T) : S.dir === 'angle' ? 'p = ' + fx(S.v * Math.cos(thr()) * T * 100, 3) + ' cm' : '—';
        } else {
          const FE = aq() * S.E, FB = aq() * S.v * S.B, opp = S.eflip === !S.into;
          const f = fields(P.x, P.y), inF = f[1] !== 0, Q = q();
          const Fy = Q * f[1] - Q * P.vx * f[5], Fx = Q * P.vy * f[5];
          M.FE.textContent = sci(FE); M.FB.textContent = sci(FB); M.F.textContent = inF ? sci(Math.hypot(Fx, Fy)) : sci(opp ? Math.abs(FE - FB) : FE + FB);
          M.v0.textContent = fx(S.E / S.B / 1e5, 3); M.v.textContent = fx(vm / 1e5, 3); M.y.textContent = P.yslit != null ? fx(P.yslit * 1000, 2) : '—';
        }
        graph();
      },
    };
  }

  // ------------------------------------------------------------------ wire mode: F = B I L sinθ
  function wireSim(api, ui, pre) {
    const S = { I: pre.I != null ? clamp(+pre.I, 0, 20) : 5, B: pre.B != null ? clamp(+pre.B, 0, 1) : 0.4, L: pre.L != null ? clamp(+pre.L, 0.05, 0.5) : 0.3,
      th: pre.th != null ? clamp(+pre.th, 0, 180) : 90, rev: false, graph: 'Fth', view: ['into', 'out', 'plane'].includes(pre.view) ? pre.view : (pre.th != null && +pre.th !== 90 ? 'plane' : 'into') };
    let ph = 0, Fshow = 0, clock = 0;
    const F = (th = S.view === 'plane' ? S.th : 90, I = S.I) => S.B * I * S.L * Math.sin(th * Math.PI / 180);
    const r0 = ui.row();
    const vB = { into: ui.button(r0, '× B داخل الصفحة', '', () => setView('into')), out: ui.button(r0, '• B خارج الصفحة', '', () => setView('out')), plane: ui.button(null, 'N ← → S  المجال في مستوى الصفحة', '', () => setView('plane')) };
    function setView(v) { S.view = v; for (const k in vB) vB[k].className = 'ph-btn ' + (k === v ? 'on' : ''); if (sTh) { sTh.el.style.display = v === 'plane' ? '' : 'none'; b90.style.display = v === 'plane' ? '' : 'none'; } }
    const r1 = ui.row();
    const bRev = ui.button(r1, '⇄ اعكس اتجاه التيار', '', () => { S.rev = !S.rev; bRev.className = 'ph-btn ' + (S.rev ? 'gold' : ''); });
    let sTh = null; const b90 = ui.button(r1, '⟂ اجعل θ = 90°', '', () => sTh.set(90));
    ui.slider('التيار I', 0, 20, 0.5, S.I, v => v + ' A', v => { S.I = v; });
    ui.slider('كثافة الفيض B', 0, 1, 0.01, S.B, v => v.toFixed(2) + ' T', v => { S.B = v; });
    ui.slider('طول السلك داخل المجال L', 0.05, 0.5, 0.01, S.L, v => v.toFixed(2) + ' m', v => { S.L = v; });
    sTh = ui.slider('الزاوية θ بين السلك و B', 0, 180, 1, S.th, v => v + '°', v => { S.th = v; });
    setView(S.view);
    ui.select('المخطط', [['Fth', 'القوة – الزاوية θ'], ['FI', 'القوة – التيار I']], S.graph, k => { S.graph = k; });
    const GC = ui.graph();
    const M = ui.meters([['F', 'F = BIL sinθ (N)'], ['d', 'اتجاه القوة'], ['s', 'sinθ'], ['BIL', 'BIL (N)'], ['n', 'عدد الإلكترونات المارة في الثانية = I/e', 1]]);
    ui.note('<b>القوة المغناطيسية في موصل يحمل تياراً:</b> F = BIL sinθ وهي مجموع القوى q(v×B) على الشحنات المتحركة داخله. تكون <b>أعظم</b> عندما يكون السلك عمودياً على المجال (θ = 90°) و<b>صفراً</b> عندما يكون موازياً له. اتجاهها بقاعدة الكف اليمنى: الأصابع من I نحو B فيشير الإبهام إلى F (عمودية على المستوي الذي يحويهما).');
    let geo;
    function drawGraph() {
      const thE = S.view === 'plane' ? S.th : 90, f = F();
        if (S.graph === 'Fth') {
          const ym = Math.max(0.05, S.B * S.I * S.L) * 1.15, Pl = H.plot(GC, { x0: 0, x1: 180, y0: 0, y1: ym, xl: 'θ (°)', yl: 'F (N)', xt: [45, 90, 135] });
          Pl.g.strokeStyle = '#f472b6'; Pl.g.lineWidth = 2.5; Pl.g.beginPath(); for (let t = 0; t <= 180; t += 2) { const X = Pl.X(t), Y = Pl.Y(F(t)); t ? Pl.g.lineTo(X, Y) : Pl.g.moveTo(X, Y); } Pl.g.stroke();
          Pl.g.fillStyle = '#fff'; Pl.g.beginPath(); Pl.g.arc(Pl.X(thE), Pl.Y(f), 5, 0, 7); Pl.g.fill();
          H.text(Pl.g, 'F = BIL sinθ', Pl.X(90), Pl.Y(ym * 0.45), { s: 11, c: '#f9a8d4', dir: 'ltr' });
        } else {
          const ym = Math.max(0.05, S.B * 20 * S.L) * 1.1, Pl = H.plot(GC, { x0: 0, x1: 20, y0: 0, y1: ym, xl: 'I (A)', yl: 'F (N)', xt: [5, 10, 15] });
          Pl.g.strokeStyle = '#f472b6'; Pl.g.lineWidth = 2.5; Pl.g.beginPath(); Pl.g.moveTo(Pl.X(0), Pl.Y(0)); Pl.g.lineTo(Pl.X(20), Pl.Y(F(thE, 20))); Pl.g.stroke();
          Pl.g.fillStyle = '#fff'; Pl.g.beginPath(); Pl.g.arc(Pl.X(S.I), Pl.Y(f), 5, 0, 7); Pl.g.fill();
          H.text(Pl.g, 'الميل = BL sinθ', Pl.X(13), Pl.Y(F(thE, 20) * 0.45) + 14, { s: 11, c: '#f9a8d4' });
        }
    }
    // B perpendicular to the page: × = into the page, • = out of the page (as drawn in the book); F lies in the page
    function perpView(g, w, h, f, top, bot, cx, cy) {
      const inB = S.view === 'into', dI = S.rev ? -1 : 1, fx = -dI * (inB ? 1 : -1), Fmax = 10, fr = clamp(Math.abs(Fshow) / Fmax, 0, 1);
      const R = Math.min(w * 0.42, 340), x0 = cx - R, x1 = cx + R, y0 = top + 26, y1 = bot - 34;
      g.fillStyle = 'rgba(124,58,237,.07)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeStyle = 'rgba(167,139,250,.35)'; g.lineWidth = 1; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
      const step = 34; g.save(); g.globalAlpha = clamp(0.25 + S.B * 0.75, 0.25, 1); g.strokeStyle = g.fillStyle = '#a78bfa'; g.lineWidth = 2;
      for (let x = x0 + step / 2; x < x1; x += step) for (let y = y0 + step / 2; y < y1; y += step) {
        if (inB) { g.beginPath(); g.moveTo(x - 6, y - 6); g.lineTo(x + 6, y + 6); g.moveTo(x + 6, y - 6); g.lineTo(x - 6, y + 6); g.stroke(); }
        else { g.beginPath(); g.arc(x, y, 6.5, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill(); }
      }
      g.restore();
      H.text(g, `B = ${S.B.toFixed(2)} T  ${inB ? '× داخل الصفحة' : '• خارج الصفحة'}`, cx, y0 - 13, { s: 14, c: '#c4b5fd' });
      // wire (vertical, in the page), pushed sideways by the force
      const Lpx = S.L / 0.5 * (y1 - y0 - 30), on = S.I > 0 && S.B > 0, wx = cx + (on ? fx * fr * 55 : 0), wy1 = cy - Lpx / 2, wy2 = cy + Lpx / 2;
      g.save(); g.lineCap = 'round'; g.strokeStyle = '#d97706'; g.lineWidth = 10; g.beginPath(); g.moveTo(wx, wy1); g.lineTo(wx, wy2); g.stroke();
      g.strokeStyle = '#fbbf24'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(wx, wy1); g.lineTo(wx, wy2); g.stroke(); g.restore();
      // leads
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.beginPath(); g.moveTo(wx, wy1); g.lineTo(cx, y0 - 2); g.moveTo(wx, wy2); g.lineTo(cx, y1 + 2); g.stroke();
      H.text(g, dI > 0 ? '−' : '+', cx + 16, y0 + 4, { s: 16, c: '#e2e8f0', dir: 'ltr' }); H.text(g, dI > 0 ? '+' : '−', cx + 16, y1 - 4, { s: 16, c: '#e2e8f0', dir: 'ltr' });
      if (S.I > 0) {
        const n = Math.max(4, Math.round(Lpx / 30));
        for (let i = 0; i < n; i++) { const s = ((i / n - ph) % 1 + 1) % 1; g.fillStyle = '#f87171'; g.beginPath(); g.arc(wx, wy1 + (wy2 - wy1) * s, 3.6, 0, 7); g.fill(); }
        const ay = cy - Lpx * 0.28; H.arrow(g, wx - fx * 24, ay + dI * 20, wx - fx * 24, ay - dI * 20, '#fbbf24', 3, 10);
        H.text(g, 'I = ' + S.I + ' A', wx - fx * 62, ay, { s: 14, c: '#fbbf24', dir: 'ltr' });
      }
      if (on) {
        const len = 30 + 70 * fr; H.arrow(g, wx + fx * 8, cy, wx + fx * (8 + len), cy, '#f472b6', 4, 13);
        H.text(g, 'F', wx + fx * (20 + len), cy - 2, { s: 17, c: '#f472b6', dir: 'ltr' });
      }
      H.text(g, on ? `F = BIL = ${sci(f, 3)} N  ${fx < 0 ? '← نحو اليسار' : 'نحو اليمين →'}` : 'F = 0', cx, y1 + 18, { s: 14, c: '#f472b6' });
      let cap;
      if (S.I === 0) cap = 'لا يوجد تيار ⇐ لا توجد شحنات متحركة في السلك ⇐ <b>لا قوة مغناطيسية</b> (F = 0).';
      else if (S.B === 0) cap = 'لا يوجد مجال مغناطيسي (B = 0) فلا تتأثر الشحنات المتحركة بقوة ⇐ F = 0.';
      else cap = `المجال <b>${inB ? 'داخل الصفحة (×)' : 'خارج الصفحة (•)'}</b> والسلك في مستوى الصفحة، فالسلك <b>عمودي</b> على المجال (θ = 90°) والقوة أعظم ما يمكن: <b>F = BIL = ${S.B.toFixed(2)}×${S.I}×${S.L.toFixed(2)} = ${sci(f, 3)} N</b>. اتجاهها بقاعدة الكف اليمنى في مستوى الصفحة <b>${fx < 0 ? 'نحو اليسار' : 'نحو اليمين'}</b>، فيندفع السلك بذلك الاتجاه. اعكس التيار أو المجال لتنعكس القوة.`;
      api.cap(cap);
      M.F.textContent = sci(f, 3); M.d.textContent = !on ? '—' : fx < 0 ? '← يسار' : 'يمين →'; M.s.textContent = '1.000'; M.BIL.textContent = sci(S.B * S.I * S.L, 3);
      M.n.textContent = S.I > 0 ? sci(S.I / QE, 3) : '0';
      drawGraph();
    }
    return {
      step(dt) { clock += dt; ph += dt * S.I * 0.06 * (S.rev ? -1 : 1); Fshow += (F() - Fshow) * Math.min(1, dt * 5); },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h);
        const f = F(), into = (f > 1e-9) !== S.rev; // u×B for u=(cosθ,sinθ,0), B=+x gives −z (into page) for 0<θ<180
        const iw = 110, ih = 92, ix = 12, iy = 46, pw = Math.min(70, w * 0.12), wide = w - 2 * (iw + 22 + pw) > 260;
        const capH = getCapH(api, h), top = wide ? 50 : iy + ih + 8, bot = h - capH - (wide ? 0 : 20), cx = w / 2, cy = (top + bot) / 2 + 10, ah = bot - top;
        const gap = Math.min(wide ? w - 2 * (iw + 22 + pw) : w - 2 * pw - 30, ah * 1.4), xl = cx - gap / 2, xr = cx + gap / 2, ph_ = Math.min(ah * 0.8, gap * 0.85);
        if (S.view !== 'plane') { perpView(g, w, h, f, top, bot, cx, cy); return; }
        // magnet poles
        g.fillStyle = '#b91c1c'; H.rr(g, xl - pw, cy - ph_ / 2, pw, ph_, 8); g.fill(); g.fillStyle = '#1d4ed8'; H.rr(g, xr, cy - ph_ / 2, pw, ph_, 8); g.fill();
        H.text(g, 'N', xl - pw / 2, cy, { s: 26, c: '#fff', dir: 'ltr' }); H.text(g, 'S', xr + pw / 2, cy, { s: 26, c: '#fff', dir: 'ltr' });
        // field lines
        const nl = Math.max(4, Math.floor(ph_ / 34)); g.save(); g.globalAlpha = clamp(0.2 + S.B * 0.7, 0.2, 0.9);
        for (let i = 0; i < nl; i++) { const y = cy - ph_ / 2 + (i + 0.5) * ph_ / nl; H.arrow(g, xl + 6, y, xr - 6, y, '#a78bfa', 1.3, 8); } g.restore();
        H.text(g, `B = ${S.B.toFixed(2)} T →`, cx, cy - ph_ / 2 - 12, { s: 13, c: '#c4b5fd', dir: 'ltr' });
        // wire
        const Lpx = S.L / 0.5 * Math.min(gap * 0.9, ph_ * 1.6), a = S.th * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a);
        const x1 = cx - ux * Lpx / 2, y1 = cy - uy * Lpx / 2, x2 = cx + ux * Lpx / 2, y2 = cy + uy * Lpx / 2;
        g.save(); g.strokeStyle = '#d97706'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
        g.strokeStyle = '#fbbf24'; g.lineWidth = 3; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
        // angle arc
        g.strokeStyle = '#e2e8f0'; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, 30, -a, 0, false); g.stroke();
        g.setLineDash([3, 3]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 45, cy); g.stroke(); g.setLineDash([]);
        H.text(g, `θ = ${S.th}°`, cx + 44 * Math.cos(-a / 2) + 18, cy + 44 * Math.sin(-a / 2) - 4, { s: 12, c: '#e2e8f0', dir: 'ltr' });
        // current direction & moving charges
        const dI = S.rev ? -1 : 1, ex = ux * dI, ey = uy * dI;
        if (S.I > 0) {
          const n = Math.max(4, Math.round(Lpx / 30));
          for (let i = 0; i < n; i++) { let s = ((i / n + ph) % 1 + 1) % 1; const px = x1 + (x2 - x1) * s, py = y1 + (y2 - y1) * s; g.fillStyle = '#f87171'; g.beginPath(); g.arc(px, py, 3.6, 0, 7); g.fill(); }
          const mx = cx + ux * Lpx * 0.32 * dI, my = cy + uy * Lpx * 0.32 * dI, nx = -uy * 18, ny = ux * 18;
          H.arrow(g, mx - ex * 18 + nx, my - ey * 18 + ny, mx + ex * 18 + nx, my + ey * 18 + ny, '#fbbf24', 2.5, 9);
          H.text(g, 'I = ' + S.I + ' A', mx + nx * 2.3, my + ny * 2.3, { s: 13, c: '#fbbf24', dir: 'ltr' });
        }
        H.text(g, dI > 0 ? '+' : '−', x1 - ux * 14, y1 - uy * 14, { s: 15, c: '#e2e8f0', dir: 'ltr' }); H.text(g, dI > 0 ? '−' : '+', x2 + ux * 14, y2 + uy * 14, { s: 15, c: '#e2e8f0', dir: 'ltr' });
        // force symbol at wire centre (perpendicular to page)
        const Fmax = 10, Rr = 10 + 26 * Math.sqrt(clamp(Math.abs(Fshow) / Fmax, 0, 1));
        if (Math.abs(f) > 1e-6 && S.I > 0) {
          const ox = cx - uy * 0 , oy = cy; const fxp = cx + (-uy) * (Rr + 26) * (uy > 0 ? 1 : -1), fyp = cy + ux * 0;
          g.save(); g.strokeStyle = g.fillStyle = '#f472b6'; g.lineWidth = 3; g.beginPath(); g.arc(ox, oy, Rr, 0, 7); g.globalAlpha = 0.2; g.fill(); g.globalAlpha = 1; g.stroke();
          if (into) { const k = Rr * 0.6; g.beginPath(); g.moveTo(ox - k, oy - k); g.lineTo(ox + k, oy + k); g.moveTo(ox + k, oy - k); g.lineTo(ox - k, oy + k); g.stroke(); }
          else { g.beginPath(); g.arc(ox, oy, Math.max(3, Rr * 0.22), 0, 7); g.fill(); }
          g.restore();
          H.text(g, `F = ${sci(f, 3)} N ${into ? '⊗ داخل الصفحة' : '⊙ خارج الصفحة'}`, cx, Math.min(bot - 12, cy + ph_ / 2 + 16), { s: 14, c: '#f472b6' });
          void fxp; void fyp;
        } else H.text(g, 'F = 0', cx, Math.min(bot - 12, cy + ph_ / 2 + 16), { s: 14, c: '#f472b6', dir: 'ltr' });
        // side view inset (looking along the field): force up = out of page
        g.fillStyle = 'rgba(6,9,26,.85)'; H.rr(g, ix, iy, iw, ih, 10); g.fill(); g.strokeStyle = '#334155'; g.stroke();
        H.text(g, 'منظر جانبي', ix + iw / 2, iy + 11, { s: 11, c: '#94a3b8' });
        const icx = ix + iw / 2, icy = iy + ih / 2 + 10;
        const disp = clamp(Fshow / Fmax, 0, 1) * 22 * (into ? 1 : -1) * (S.I > 0 ? 1 : 0);
        g.fillStyle = '#d97706'; g.beginPath(); g.arc(icx, icy + disp * 0.3, 6, 0, 7); g.fill();
        if (Math.abs(f) > 1e-6 && S.I > 0) H.arrow(g, icx, icy + disp * 0.3, icx, icy + disp * 0.3 + (into ? 1 : -1) * (12 + 18 * clamp(Fshow / Fmax, 0, 1)), '#f472b6', 2.5, 7);
        H.text(g, 'أعلى = خارج الصفحة', ix + iw / 2, iy + ih - 8, { s: 10.5, c: '#94a3b8' });
        // caption + meters
        const sn = Math.sin(a);
        let cap;
        if (S.I === 0) cap = 'لا يوجد تيار ⇐ لا توجد شحنات متحركة في السلك ⇐ <b>لا قوة مغناطيسية</b> (F = 0).';
        else if (S.B === 0) cap = 'لا يوجد مجال مغناطيسي (B = 0) فلا تتأثر الشحنات المتحركة بقوة ⇐ F = 0.';
        else if (Math.abs(sn) < 0.01) cap = `السلك <b>موازٍ</b> للمجال (θ = ${S.th}°) ⇒ sinθ = 0 ⇒ <b>F = 0</b>؛ الشحنات تتحرك موازية لـ B فلا تتأثر بقوة.`;
        else cap = `كل شحنة متحركة في السلك تتأثر بقوة q(v×B)، ومجموعها <b>F = BIL sinθ = ${S.B.toFixed(2)}×${S.I}×${S.L.toFixed(2)}×${sn.toFixed(2)} = ${sci(f, 3)} N</b>، اتجاهها <b>${into ? 'نحو داخل الصفحة' : 'نحو خارج الصفحة'}</b> (عمودي على السلك وعلى B)${Math.abs(S.th - 90) < 0.5 ? ' وهي أعظم ما يمكن لأن θ = 90°' : ''}.`;
        api.cap(cap);
        M.F.textContent = sci(f, 3); M.d.textContent = Math.abs(f) < 1e-9 || S.I === 0 ? '—' : into ? '⊗ داخل' : '⊙ خارج'; M.s.textContent = sn.toFixed(3); M.BIL.textContent = sci(S.B * S.I * S.L, 3);
        M.n.textContent = S.I > 0 ? sci(S.I / QE, 3) : '0';
        drawGraph();
      },
    };
  }

  PHYS.register('field', {
    title: 'محاكي الشحنة في المجالين الكهربائي والمغناطيسي',
    sub: 'اختر الجسيم وإشارته وسرعته وشدة المجال واتجاهه، ثم أطلق الشحنة وادرس مسارها والقوى المؤثرة فيها',
    modes: [['E', 'مجال كهربائي FE = qE'], ['B', 'مجال مغناطيسي FB = qvB sinθ'], ['EB', 'قوة لورنز (منتقي السرعة)'], ['wire', 'سلك يحمل تياراً F = BIL sinθ']],
    create(api, ui, mode, pre) {
      pre = pre || {};
      return mode === 'wire' ? wireSim(api, ui, pre) : particleSim(api, ui, mode, pre);
    },
  });
})();
