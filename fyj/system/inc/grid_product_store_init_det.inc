config.initpage = function(gridNode){
	var grid = gridNode.page;
	var event = gridNode.event;
	//表格编辑后事件
	grid.on('afteredit', function(e) {
		if(e.field =='fyj_product_store_init_det__fyj_init_num'){
			var init_num = e.record.get('fyj_product_store_init_det__fyj_init_num')//入库数量
            var fyj_price = e.record.get('fyj_product_store_init_det__fyj_price')//单价
			if(parseFloat(init_num)<=0){
				JxHint.alert(jx.project.tip49);//数量填写有误
				e.record.set('fyj_product_store_init_det__fyj_init_num','');//入库数量
				return false;
			}else{
                e.record.set('fyj_product_store_init_det__fyj_money',parseFloat(init_num)*parseFloat(fyj_price));
            }
		}
        if(e.field =='fyj_product_store_init_det__fyj_price'){
			var init_num = e.record.get('fyj_product_store_init_det__fyj_init_num')//入库数量
            var fyj_price = e.record.get('fyj_product_store_init_det__fyj_price')//单价
			if(parseFloat(fyj_price)<=0){
				JxHint.alert(jx.project.tip32);//单价填写有误
				e.record.set('fyj_product_store_init_det__fyj_price','');//单价
				return false;
			}else{
                e.record.set('fyj_product_store_init_det__fyj_money',parseFloat(init_num)*parseFloat(fyj_price));
            }
		}
		if(e.field == 'fyj_product_store_init_det__fyj_product_date'){
			var fyj_shelf_life = e.record.get('fyj_product_store_init_det__fyj_shelf_life');
			var fyj_shelf_unit = e.record.get('fyj_product_store_init_det__fyj_shelf_unit');
			var fyj_product_date = e.record.get('fyj_product_store_init_det__fyj_product_date');
			var date = new Date(fyj_product_date.toDateString());
			var a = date.setDate(date.getDate());
			if(fyj_shelf_unit == '1'){
				var date_year = date.setFullYear(date.getFullYear() + fyj_shelf_life);
				var date_new = new Date(date_year);
				e.record.set('fyj_product_store_init_det__fyj_invalid_date',date_new);
			}
			if(fyj_shelf_unit == '2'){
				var date_month = date.setMonth((date.getMonth() + fyj_shelf_life));
				var date_new = new Date(date_month);
				e.record.set('fyj_product_store_init_det__fyj_invalid_date',date_new);
			}
			if(fyj_shelf_unit == '3'){
				var date_day = date.setDate(date.getDate() + fyj_shelf_life);
				var date_new = new Date(date_day);
				e.record.set('fyj_product_store_init_det__fyj_invalid_date',date_new);
			}
		}
	});

	grid.on('beforeedit', function(e) {
		//JxHint.alert("入库数量填写有误");
		var fyj_use_batch = e.record.get('fyj_product_store_init_det__fyj_use_batch');
		var fyj_use_shelf = e.record.get('fyj_product_store_init_det__fyj_use_shelf');
		var is_order_imp = e.record.get('fyj_product_store_init_det__is_order_imp');
		if (e.field == 'fyj_product_store_init_det__fyj_batch_code') {
			if (fyj_use_batch == '0'){
				return false;
			}
		}
		if(e.field == 'fyj_product_store_init_det__fyj_product_code'){
			if(is_order_imp == '0'){
				return false;
			}
		}
		if (e.field == 'fyj_product_store_init_det__fyj_shelf_life') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
		
		if (e.field == 'fyj_product_store_init_det__fyj_shelf_unit') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
		
		if (e.field == 'fyj_product_store_init_det__fyj_product_date') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
		
		if (e.field == 'fyj_product_store_init_det__fyj_invalid_date') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
	});
};


config.eventcfg = {
    //生成序列号
    createCode: function(){
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var fyj_det_id = record.get('fyj_product_store_init_det__fyj_det_id');
        var fyj_use_sn = record.get('fyj_product_store_init_det__fyj_use_sn');
        if(fyj_use_sn == '0'){
            JxHint.alert(jx.project.tip50);//此货品没有开启序列号管理，不需要生成序列号
            return false;
        }
        var fyj_init_num = record.get('fyj_product_store_init_det__fyj_init_num');
        if(parseFloat(fyj_init_num)<=0){
            JxHint.alert(jx.project.tip51);//请填写数量
            return false;
        }
        var params = 'funid=product_store_init_det&eventcode=createCode&fyj_det_id='+fyj_det_id;
        //alert(params);
        var endcall = function(){
            self.grid.getStore().reload();
        }
		Request.postRequest(params, endcall);
    },
    //查看序列号
    showCode: function(){
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var src_id = record.get('fyj_product_store_init_det__fyj_det_id');
        var fyj_det_id = record.get('fyj_product_store_init_det__fyj_det_id');
        var fyj_use_sn = record.get('fyj_product_store_init_det__fyj_use_sn');
        if(fyj_use_sn == '0'){
            JxHint.alert(jx.project.tip20);//此货品没有开启序列号管理，无序列号查看
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_auditing = pform.get('fyj_product_store_init__fyj_auditing');
        var fyj_init_id = pform.get('fyj_product_store_init__fyj_init_id');
        window.main_id = fyj_init_id;
        window.auditing = fyj_auditing;
        window.src_id = fyj_det_id;
        window.grid = self.grid;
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
		var define = Jxstar.findNode('fyj_order_sn_init');
		Jxstar.showData({
			filename: define.gridpage, //define.layout
			title: define.nodetitle,
			pagetype: 'editgrid',
			nodedefine: define,
			callback: hdcall
		});
    }
}