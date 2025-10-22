config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
    
    
    event.on('beforecreate', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_unit=pf.get('fyj_base_product__fyj_unit');
		if(fyj_unit!=null||fyj_unit.length>0){
            record.set('fyj_base_product_unit_det__fyj_conversion_unit', fyj_unit);
        }
    });
    
    event.on('beforecreate2', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_is_multiunit=pf.get('fyj_base_product__fyj_is_multiunit');
        if(fyj_is_multiunit!='1'){
            JxHint.alert("此存货未开启多单位，不能新增");
            return false;
        }
    });
    
    grid.on('beforeedit', function(e){
       	if(e.field!='fyj_base_product_unit_det__fyj_scan_num'){
            var fyj_unit_type = e.record.get('fyj_base_product_unit_det__fyj_unit_type');
            if (fyj_unit_type == '1') {
                return false;
            }
        }
    });
}