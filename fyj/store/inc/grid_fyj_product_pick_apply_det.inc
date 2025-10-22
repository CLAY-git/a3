config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
    
    grid.on('afteredit',function(e){
        if(e.field =='fyj_product_pick_apply_det__fyj_pick_num'|| e.field == 'fyj_product_pick_apply_det__fyj_product_code' || e.field == 'fyj_product_pick_apply_det__fyj_product_name'){
            var fyj_pick_num = e.record.get('fyj_product_pick_apply_det__fyj_pick_num')//拣货数量
            var fyj_price = e.record.get('fyj_product_pick_apply_det__fyj_price')//单价
			if (!fyj_pick_num || fyj_pick_num.length <= 0||parseFloat(fyj_pick_num) <= 0) {
				e.record.set('fyj_product_pick_apply_det__fyj_pick_num', '0');
				fyj_pick_num = e.record.get('fyj_product_pick_apply_det__fyj_pick_num'); //采购数量
			}
			e.record.set('fyj_product_pick_apply_det__fyj_money',parseFloat(fyj_pick_num)*parseFloat(fyj_price));
        }
    });
    
    
    event.on('beforecreate2', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_src_id=pf.get('fyj_product_pick_apply__fyj_src_id');
		if(fyj_src_id!=null&&fyj_src_id.length>0){
            JxHint.alert(jx.project.tip107);//此单据为从来源单据导入，不能新增
            return false
        }
        return true;
    });
     event.on('beforeimport', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_src_id=pf.get('fyj_product_pick_apply__fyj_src_id');
		if(fyj_src_id!=null&&fyj_src_id.length>0){
            JxHint.alert(jx.project.tip107);//此单据为从来源单据导入，不能新增
            return false
        }
        return true;
    });
}