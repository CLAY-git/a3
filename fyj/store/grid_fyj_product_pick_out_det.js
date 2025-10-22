Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:157, sortable:true}, field:{name:'fyj_product_pick_out_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:197, sortable:true}, field:{name:'fyj_product_pick_out_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:83, sortable:true}, field:{name:'fyj_product_pick_out_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_pick_out_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:59, sortable:true}, field:{name:'fyj_product_pick_out_det__fyj_unit',type:'string'}},
	{col:{header:'拣货数量', width:80, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_out_det__fyj_pick_num',type:'float'}},
	{col:{header:'拣货库位', width:100, sortable:true}, field:{name:'fyj_product_pick_out_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_pick_out_det__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:154, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick_out_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:139, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick_out_det__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:215, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_pick_out_det__fyj_det_memo',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_location_code',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_pick_out_det__fyj_shelf_life',type:'int'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_product_id',type:'string'}},
	{col:{header:'拣货明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_src_det_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_location_id',type:'string'}},
	{col:{header:'出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_out_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_det_id',type:'string'}},
	{col:{header:'拣货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_src_id',type:'string'}},
	{col:{header:'来源出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_src_out_id',type:'string'}},
	{col:{header:'来源出库明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_src_out_det_id',type:'string'}},
	{col:{header:'单据单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_out_det__fyj_num_order',type:'float'}},
	{col:{header:'单据单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_order_unit',type:'string'}},
	{col:{header:'单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_out_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_out_det__fyj_money',type:'float'}},
	{col:{header:'订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_order_code',type:'string'}},
	{col:{header:'是否对账', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_is_account',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_order_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out_det__fyj_order_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_pick_out_det'
	};
	
	
	config.eventcfg = {
    //查看条码
    show_code: function(){
        var self = this;
        var event = self.grid.gridNode.event;
		var records = this.grid.getSelectionModel().getSelections();
  		if (!JxUtil.selectone(records)) return;
        var src_id = records[0].get("fyj_product_pick_out_det__fyj_det_id");
        var product_id=records[0].get('fyj_product_pick_out_det__fyj_product_id');
        var location_id=records[0].get('fyj_product_pick_out_det__fyj_out_location_id');
        var batch_code=records[0].get('fyj_product_pick_out_det__fyj_batch_code');
        var fyj_use_sn=records[0].get('fyj_product_pick_out_det__fyj_use_sn');
        
        if(fyj_use_sn!='1'){
            JxHint.alert(jx.project.tip20);//此货品没有开启序列号管理，无序列号可查看
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var auditing = pform.get('fyj_product_pick_out__fyj_auditing');
        var out_id = pform.get('fyj_product_pick_out__fyj_out_id');
        var house_id = pform.get('fyj_product_pick_out__fyj_house_id');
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
		var define = Jxstar.findNode('fyj_order_sn_product_pick_out');
		Jxstar.showData({
			filename: define.gridpage, //define.layout
			title: define.nodetitle,
			pagetype: 'editgrid',
			nodedefine: define,
			callback: hdcall
		});
    }
};
		
	return new Jxstar.GridNode(config);
}