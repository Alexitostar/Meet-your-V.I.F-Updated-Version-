var hasbroTrack=hasbroTrack||{};
var site_account="hasbroequestriagirls, hasbroglobal";

hasbroTrack=function(linkId,propval)
{
    'use strict';
    console.log(linkId,propval);
    try
    {
        linkId=linkId?linkId.replace(/_/g,' '):'';
        propval=propval?propval.replace(/_/g,' '):'';
    }
    catch(e)
    {
        return '';
    }
    try
    {
        if(linkId)
        {
            // this is the section that is specific to the tracking that you need to add for your games
            // change the variables to include all variables that you are tracking - as defined in the requirements
            // start by clearing the variables out by setting them to ''
            // remove any variables you don't need
            // EDIT BELOW TO ADD AND REMOVE VARIABLES AS NEEDED
            var event = '', var32 = '', var49 = '', var52 = '', var54 = '', var55 = '', var58='',
                var59 = '', var66 = '', var70='';
            // based on linkId passed - set only the variables needed for each interaction as defined in requirements
            // EDIT BELOW TO ADD AND REMOVE INTERACTIONS AND VARIABLES AS NEEDED
            switch(linkId){
                case "VIF:play":
                    var70=propval;
                    event='event10';
                    break;
                case "VIF:replay":
                    var70=propval;
                    event='event10';
                    break;
                case "VIF:girl":
                    var55=propval;
                    event='event55';
                    break;
                case "VIF:win":
                    var49=propval;
                    event='event49';
                    break;
                case "VIF:view":
                    var58=propval;
                    event='event58';
                    break;
                case "VIF:print":
                    var32=propval;
                    event='event57';
                    break;
                case "VIF:help":
                    var66=propval;
                    event='event64';
                    break;
                case "VIF:mute":
                    var59=propval;
                    event='event59';
                    break;
            }

            // change this to add the variables needed to list in the linkTrackVars string - they can be added in any order
            // and then add each variable as a eVar and prop - for each var - set a eVar and prop for the same number
            // remove any variables you don't need
            // EDIT BELOW TO ADD AND REMOVE VARIABLES AS NEEDED
			
            /*var stlvars={
                linkTrackVars : 'prop32, eVar32, prop49, eVar49, prop55, eVar55, prop58, eVar58, prop59, eVar59, prop66, eVar66, prop70, eVar70',
                linkTrackEvents : event,
                events : event,
                prop32 : eVar32 : var32,
                prop49 : eVar49 : var49,
                prop55 : eVar55 : var55,
                prop58 : eVar58 : var58,
                prop59 : eVar59 : var59,
                prop66 : eVar66 : var66,
                prop70 : eVar70 : var70
            };*/
			
			var stlvars={
                linkTrackVars : 'prop32, eVar32, prop49, eVar49, prop55, eVar55, prop58, eVar58, prop59, eVar59, prop66, eVar66, prop70, eVar70',
                linkTrackEvents : event,
                events : event,
                prop32 : var32,
                prop49 : var49,
                prop55 : var55,
                prop58 : var58,
                prop59 : var59,
                prop66 : var66,
                prop70 : var70,
				eVar32 : var32,
                eVar49 : var49,
                eVar55 : var55,
                eVar58 : var58,
                eVar59 : var59,
                eVar66 : var66,
                eVar70 : var70
            };

        if(typeof(s)!=='undefined'&&s.tl)
        // this is what actually sends the tracking to Omniture = s and s.tl is defined in the parent code s_code.js
            s.tl(true, 'o', linkId, stlvars)


    }
}
catch(e){}
return '';
};
