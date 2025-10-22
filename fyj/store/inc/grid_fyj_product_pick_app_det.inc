config.eventcfg = {
    //查看条码
    show_code: function(){
        var self = this;
        var event = self.grid.gridNode.event;
		var records = this.grid.getSelectionModel().getSelections();
  		if (!JxUtil.selectone(records)) return;
        var src_id = records[0].get("fyj_product_pick_app_det__fyj_det_id");
        var product_id=records[0].get('fyj_product_pick_app_det__fyj_product_id');
        var location_id=records[0].get('fyj_product_pick_app_det__fyj_out_location_id');
        var batch_code=records[0].get('fyj_product_pick_app_det__fyj_batch_code');
        var fyj_use_sn=records[0].get('fyj_product_pick_app_det__fyj_use_sn');
        
        if(fyj_use_sn!='1'){
            JxHint.alert(jx.project.tip20);//此货品没有开启序列号管理，无序列号可查看
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var auditing = pform.get('fyj_product_pick_app_det__fyj_auditing');
        var out_id = pform.get('fyj_product_pick_app_det__fyj_app_id');
        var house_id = pform.get('fyj_product_pick_app_det__fyj_house_id');
        window.main_id = out_id;
        window.auditing = auditing;
        window.src_id = src_id;
        window.product_id = product_id;
        window.location_id = location_id;
        window.house_id = house_id;
        window.batch_code = batch_code;
        window.grid = self.grid;
        window.fun_id = "fyj_product_pick_out_det";
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
		var where_type = 'string';
		var where_value = src_id;
        //加载数据
		var hdcall = function(grid) {
			//设置外键值与目标功能ID
			grid.destGrid = self.grid;
			//删除GRID的自定义参数
			grid.on('beforedestroy', function(gp){
				gp.destSrcdetId = null;		delete gp.destSrcdetId;
				gp.destSrcId = null;		delete gp.destSrcId;
				gp.destGrid = null;			delete gp.destGrid;
   				gp = null;
				return true;
			});	
			//显示数据
			JxUtil.delay(500, function(){
                grid.fkValue = src_id;
				Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
			});
		};

		//打开&显示序列号
		var define = Jxstar.findNode('fyj_order_sn_product_pick_app');
		Jxstar.showData({
			filename: define.gridpage, //define.layout
			title: define.nodetitle,
			pagetype: 'editgrid',
			nodedefine: define,
			callback: hdcall
		});
    }
};