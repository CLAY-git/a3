
    var Datanodepos = Jxstar.findComboData('nodepos');
	var myitem = config.param.items[0].items[0].items[0].items;
	var xitem = {xtype:'radiogroup', fieldLabel:'添加节点位置*', labelStyle:'color:red;', name:'nodepos', defaultval:'0', 
						anchor:'100%', editable:false, items:JxUtil.getGroupData('nodepos')};
	myitem.insert(0, xitem);
    
    config.initpage = function(fnode) {

        fnode.event.on('aftercreate', function(fe, data){
            //var pgrid = JxUtil.tmpNodeGrid;
            //if (pgrid) pgrid.getStore().reload();
        });
    };

